"""Checks the GDS token files against TOKENS.md sections 3 to 8: tiers, tool parity, naming, the ramps, the
deprecated paths, contrast on the pairs of roles components put together, and colour vision on the chart colours.
Run from packages/tokens."""
import json, re, sys, pathlib

root = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(".")
T = root / "tokens"

def load(p):
    return json.loads((p).read_text())

def walk(node, path=(), out=None):
    out = out if out is not None else {}
    for k, v in node.items():
        if k.startswith("$"):
            continue
        if isinstance(v, dict) and "$value" in v:
            out[".".join(path + (k,))] = v
        elif isinstance(v, dict):
            walk(v, path + (k,), out)
    return out

def refs(value):
    s = json.dumps(value)
    return re.findall(r"\{([a-z0-9.\-]+)\}", s)

prim = walk(load(T / "primitives.tokens.json"))
base = walk(load(T / "semantic/base.tokens.json"))
color = walk(load(T / "semantic/color.light.tokens.json"))
tools = {p.name.replace(".tokens.json", ""): walk(load(p)) for p in sorted((T / "semantic/tool").glob("*.tokens.json"))}
DEFAULT_TOOL = "digital-service"
comp = walk(load(T / "components.tokens.json"))
for p in sorted((T / "components").glob("*.tokens.json")):
    for k, v in walk(load(p)).items():
        if k in comp:
            raise SystemExit(f"{k} is in components.tokens.json and in components/{p.name}")
        comp[k] = v
deprecated = load(T / "deprecated.json")
sem = {**base, **color, **tools[DEFAULT_TOOL]}

errors = []

# tier 1: no references
for p, t in prim.items():
    if refs(t["$value"]):
        errors.append(f"tier1 has reference: {p}")

# tier 2: references into tier 1 only, all resolve. A colour role is always a reference. A composite (type,
# elevation) is built from references; the one literal it may carry is a zero offset.
def literals(value):
    if isinstance(value, str):
        return [] if re.fullmatch(r"\{[a-z0-9.\-]+\}", value) else [value]
    if isinstance(value, list):
        return [x for v in value for x in literals(v)]
    if isinstance(value, dict):
        if set(value) == {"value", "unit"}:
            return [] if value["value"] == 0 else [value]
        return [x for v in value.values() for x in literals(v)]
    return [value]

tier2 = [("base", base), ("color", color)] + [(f"tool {n}", t) for n, t in tools.items()]
for name, tier in tier2:
    for p, t in tier.items():
        rs = refs(t["$value"])
        if not rs or literals(t["$value"]):
            errors.append(f"tier2 {name} raw value: {p}")
        for r in rs:
            if r not in prim:
                errors.append(f"tier2 {name} {p} -> {r} not in tier1")

# tier 3: references into tier 2 only
for p, t in comp.items():
    rs = refs(t["$value"])
    if not rs:
        errors.append(f"tier3 raw value: {p}")
    for r in rs:
        if r not in sem:
            where = "tier1" if r in prim else "missing"
            errors.append(f"tier3 {p} -> {r} ({where})")

# tool parity: every tool file has the same paths
for name, tier in tools.items():
    if set(tier) != set(tools[DEFAULT_TOOL]):
        errors.append(f"tool parity: {name} differs from {DEFAULT_TOOL}: {sorted(set(tier) ^ set(tools[DEFAULT_TOOL]))}")

# naming grammar and categories (TOKENS.md section 4)
grammar = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*(\.[a-z0-9]+(-[a-z0-9]+)*)+$")
for p in list(prim) + list(sem) + list(comp) + list(deprecated["tokens"]):
    if not grammar.match(p):
        errors.append(f"naming: {p}")
TIER1 = {"color", "font", "space", "size", "radius", "border", "shadow", "blur", "motion", "opacity", "z"}
TIER2 = {"color", "type", "space", "size", "radius", "border", "elevation", "blur", "motion"}
for p in prim:
    if p.split(".")[0] not in TIER1:
        errors.append(f"tier1 category not allowed: {p}")
for p in sem:
    if p.split(".")[0] not in TIER2:
        errors.append(f"tier2 category not allowed: {p}")
for p in comp:
    if p.split(".")[0] in TIER1 | TIER2:
        errors.append(f"tier3 token under a tier 1 or 2 category: {p}")

# a full path exists in exactly one tier
for p in set(prim) & (set(sem) | set(comp)):
    errors.append(f"path in two tiers: {p}")
for p in set(sem) & set(comp):
    errors.append(f"path in two tiers: {p}")

# deprecated paths (TOKENS.md section 7): each points at one live tier 2 or 3 token and says so
live = set(sem) | set(comp)
if not re.fullmatch(r"\d+\.\d+\.\d+", deprecated.get("removeIn", "")):
    errors.append("deprecated.json needs removeIn, a version")
for old, entry in deprecated["tokens"].items():
    m = re.fullmatch(r"\{([a-z0-9.\-]+)\}", entry.get("$value", ""))
    if old in live or old in prim:
        errors.append(f"deprecated {old} is still a live token")
    if not m or m.group(1) not in live:
        errors.append(f"deprecated {old} must point at one live tier 2 or 3 token, has {entry.get('$value')}")
    elif not entry.get("$deprecated", "").startswith(f"Use {m.group(1)}."):
        errors.append(f"deprecated {old}: $deprecated must start with 'Use {m.group(1)}.'")

# ---------- colour (TOKENS.md section 5) ----------

def rgba(hex_):
    h = hex_.lstrip("#")
    return [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)] + [int(h[6:8], 16) / 255 if len(h) == 8 else 1.0]

def over(fg, bg):
    """fg (with alpha) painted on an opaque bg."""
    a = fg[3]
    return [fg[i] * a + bg[i] * (1 - a) for i in range(3)] + [1.0]

def lum(c):
    lin = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c[:3]]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]

def contrast(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)

report = []

# Ramps: ten hues of 11 steps, 1 lightest to 11 darkest, and the neutral scale 0 (white) to 11 (black).
HUES = ("navy", "blue", "green", "lime", "yellow", "red", "purple", "orange", "pink", "azure")
for hue, first in [(h, 1) for h in HUES] + [("neutral", 0)]:
    steps = [prim.get(f"color.{hue}.{n}", {}).get("$value") for n in range(first, 12)]
    if None in steps:
        errors.append(f"ramp color.{hue} needs steps {first} to 11")
        continue
    if any(lum(rgba(steps[i])) <= lum(rgba(steps[i + 1])) for i in range(len(steps) - 1)):
        errors.append(f"ramp color.{hue} does not darken from {first} to 11")

# An alpha colour is a ramp step at the percentage in its name: color.alpha.neutral-1.16 is neutral 1 at 16%.
# Listed here: the one Figma delivers with another value. It is reported and sent back to 1508, not changed.
ALPHA_AS_DELIVERED = {"color.alpha.neutral-0.18": "#ffffff33"}
for p, t in prim.items():
    m = re.match(r"^color\.alpha\.([a-z]+)-(\d+)\.(\d+)$", p)
    if not m:
        if p.startswith("color.alpha."):
            errors.append(f"{p}: an alpha colour is named color.alpha.<hue>-<step>.<percent>")
        continue
    hue, step, pct = m.groups()
    source = prim.get(f"color.{hue}.{step}", {}).get("$value")
    if not source:
        errors.append(f"{p}: color.{hue}.{step} does not exist")
        continue
    got = t["$value"]
    alpha = int(got[7:9], 16) if len(got) == 9 else 255
    if p in ALPHA_AS_DELIVERED:
        if got != ALPHA_AS_DELIVERED[p]:
            errors.append(f"{p} changed; it is listed as delivered at {ALPHA_AS_DELIVERED[p]}")
        report.append(f"alpha {p} is {got}: {round(alpha / 255 * 100)}%, named {pct}%  as delivered")
    elif got[:7] != source or abs(alpha - int(pct) / 100 * 255) > 1:
        errors.append(f"{p} is {got}, expected color.{hue}.{step} ({source}) at {pct}%")

# Contrast is checked where colours meet: on the pairs of roles a component puts together.
# (fg role, bg role, minimum, what a translucent bg sits on). 4.5 is body text; 3 is large text, icons, the focus
# ring and the edge or fill that makes a control recognisable.
D, I, TOOL = "surface.default.base", "surface.inverse.base", "surface.tool.base"
PAIRS = []
def pair(fg, bg, need, under=None):
    PAIRS.append((fg, bg, need, under))

for s in ("base", "subtle", "emphasized"):
    pair("content.default.primary", f"surface.default.{s}", 4.5)
    pair("content.default.secondary", f"surface.default.{s}", 4.5)
pair("line.focus", "surface.default.base", 3.0)
pair("line.focus", "surface.default.subtle", 3.0)
pair("line.border.strong", "surface.default.base", 3.0)
pair("line.border.selected", "surface.default.base", 3.0)
pair("line.border.active", "surface.default.base", 3.0)
pair("content.on-highlight.primary", "surface.highlight.base", 4.5)
for state in ("bg", "bg-hover", "bg-active"):
    pair("interactive.default.fg", f"interactive.default.{state}", 4.5)
    pair("interactive.subtle.fg", f"interactive.subtle.{state}", 4.5, D)
    pair("interactive.highlight.fg", f"interactive.highlight.{state}", 4.5)
    pair("interactive.on-inverse.fg", f"interactive.on-inverse.{state}", 4.5)
    pair("interactive.on-inverse-subtle.fg", f"interactive.on-inverse-subtle.{state}", 4.5, I)
for state in ("bg", "bg-hover", "bg-active", "bg-selected"):
    pair("interactive.item.fg", f"interactive.item.{state}", 4.5, D)
    pair("interactive.item-on-inverse.fg", f"interactive.item-on-inverse.{state}", 4.5, I)
pair("interactive.selected.fg", "interactive.selected.bg", 4.5)
pair("interactive.selected.bg", "surface.default.base", 3.0)
pair("interactive.field.fg", "interactive.field.bg", 4.5)
pair("interactive.field.fg-placeholder", "interactive.field.bg", 4.5)
pair("interactive.field.border-hover", "interactive.field.bg", 3.0)
pair("interactive.field.border-focus", "interactive.field.bg", 3.0)
pair("interactive.field-on-inverse.fg", "interactive.field-on-inverse.bg", 4.5)
pair("interactive.field-on-inverse.fg-placeholder", "interactive.field-on-inverse.bg", 4.5)
pair("interactive.field-on-inverse.border-focus", "interactive.field-on-inverse.bg", 3.0)
for s in ("base", "subtle"):
    pair("content.on-inverse.primary", f"surface.inverse.{s}", 4.5)
    pair("content.on-inverse.secondary", f"surface.inverse.{s}", 4.5)
pair("content.highlight", "surface.inverse.base", 4.5)
pair("line.focus", "surface.inverse.base", 3.0)
pair("line.border.selected-on-inverse", "surface.inverse.base", 3.0)
pair("line.border.active-on-inverse", "surface.inverse.base", 3.0)
pair("status.ready", "surface.default.base", 3.0)
for sector in ("stationary-energy", "transportation", "waste", "ippu", "afolu"):
    pair(f"data.on-sector.{sector}", f"data.sector.{sector}", 4.5)
    pair(f"data.sector.{sector}", "surface.default.base", 3.0)
    pair(f"data.sector.{sector}", "surface.inverse.base", 3.0)
# gds-only roles
for status in ("good", "warning", "critical", "info", "neutral"):
    pair(f"status.{status}.fg", f"status.{status}.bg", 4.5)
    pair(f"status.{status}.solid", "surface.default.base", 3.0)
    pair("content.on-inverse.primary", f"status.{status}.solid", 4.5)  # the label of a solid badge
pair("interactive.default.fg", "status.critical.solid", 4.5)  # the destructive button
pair("interactive.default.fg", "status.critical.fg", 4.5)  # the destructive button, hovered
pair("content.on-inverse.primary", "ai.fg", 4.5)  # the label of a solid AI badge
pair("status.critical.border", "interactive.field-on-inverse.bg", 4.5)  # the error text of a field on the inverse layer
pair("ai.fg", "ai.bg", 4.5)
pair("ai.marker", "ai.bg", 3.0)
pair("data.label", "surface.default.base", 4.5)
pair("data.reference", "surface.default.base", 3.0)
# Per tool: what sits on the tool ground and on the accent, and the tool's chart colour.
TOOL_PAIRS = [
    ("content.on-tool.primary", "surface.tool.base", 4.5, None),
    ("content.on-tool-accent.primary", "surface.tool.accent", 4.5, None),
    ("content.on-tool.primary", "surface.on-tool.selected", 4.5, TOOL),
    ("content.on-tool.primary", "surface.ground-sheen.light", 4.5, TOOL),  # the corner where the sheen is lightest
    ("data.accent", "surface.default.base", 3.0, None),
    ("data.accent", "surface.inverse.base", 3.0, None),
    ("interactive.highlight.bg", "surface.tool.base", 3.0, None),  # the yellow action and signal on the tool ground
    ("content.on-inverse.primary", "surface.tool.base", 4.5, None),  # an inverse button, tag or link on the tool ground
]

# Reported, not enforced. AS_DELIVERED are pairs the 1508 Figma file delivers below the minimum: its values are
# not changed here (TOKENS.md section 5), so they are listed, shown in docs/figma-parity.md and sent back to 1508.
# A pair that is fixed in Figma leaves this list. WATCH are pairs that have no minimum by rule (a disabled
# control, a decorative outline) and are printed so nobody is surprised.
AS_DELIVERED = [
    ("interactive.field.border", "interactive.field.bg", 3.0, None),
    ("interactive.field-on-inverse.border", "interactive.field-on-inverse.bg", 3.0, I),
    # Secondary text on the tinted fills of the inverse layer: the meta line of a subtle Banner and of a
    # selected card. It passes on the plain inverse surfaces.
    ("content.on-inverse.secondary", "surface.on-inverse.subtle", 4.5, I),
    ("content.on-inverse.secondary", "interactive.item-on-inverse.bg-selected", 4.5, I),
]
# For every tool: white text on the 20% white fill of the selected tab and tool. Six of the seven grounds are too
# light for it at 4.5; Report (navy 7) passes. And the off-white text of the inverse layer on the tool ground
# itself, where Figma places the inverse Button and Tag: white (content.on-tool.primary) passes there, off-white
# does not on every ground. The ground sheen lightens the start corner by 28%, where the city's name stands: white
# text passes there on Report only, and gains contrast along the diagonal.
AS_DELIVERED_TOOL = [
    ("content.on-tool.primary", "surface.on-tool.selected"),
    ("content.on-tool.primary", "surface.ground-sheen.light"),
    ("content.on-inverse.primary", "surface.tool.base"),
]
WATCH = [
    ("line.border.subtle", "surface.default.base", 3.0, None),
    ("line.border.on-inverse-subtle", "surface.inverse.base", 3.0, I),
    ("interactive.disabled.fg", "interactive.disabled.bg", 4.5, None),
    ("interactive.field.fg-disabled", "interactive.field.bg-disabled", 4.5, None),
    ("interactive.field-on-inverse.fg-disabled", "interactive.field-on-inverse.bg-disabled", 4.5, None),
    ("interactive.item.fg-disabled", "surface.default.base", 4.5, None),
]

def resolver(tool):
    tier = {**color, **tools[tool]}
    def resolve(role):
        r = refs(tier[f"color.{role}"]["$value"])
        return rgba(prim[r[0]]["$value"])
    return resolve

def measure(resolve, fg, bg, under):
    ground = resolve(bg)
    if ground[3] < 1:
        ground = over(ground, resolve(under or D))
    ink = resolve(fg)
    if ink[3] < 1:
        ink = over(ink, ground)
    return contrast(ink, ground)

resolve = resolver(DEFAULT_TOOL)
for fg, bg, need, under in PAIRS:
    c = measure(resolve, fg, bg, under)
    report.append(f"{fg} on {bg}: {c:.2f} (min {need}){'' if c >= need else '  FAIL'}")
    if c < need:
        errors.append(f"contrast {fg} on {bg} = {c:.2f} < {need}")
for fg, bg, need, under in AS_DELIVERED:
    c = measure(resolve, fg, bg, under)
    report.append(f"{fg} on {bg}: {c:.2f} (min {need})  {'as delivered, below the minimum' if c < need else 'now passes: move it to PAIRS'}")
for fg, bg, need, under in WATCH:
    c = measure(resolve, fg, bg, under)
    report.append(f"{fg} on {bg}: {c:.2f} (min {need}){'' if c >= need else '  watch'}")
for tool in tools:
    resolve = resolver(tool)
    for fg, bg, need, under in TOOL_PAIRS:
        c = measure(resolve, fg, bg, under)
        delivered = (fg, bg) in AS_DELIVERED_TOOL
        flag = "" if c >= need else ("  as delivered, below the minimum" if delivered else "  FAIL")
        report.append(f"{tool}: {fg} on {bg}: {c:.2f} (min {need}){flag}")
        if c < need and not delivered:
            errors.append(f"contrast {tool}: {fg} on {bg} = {c:.2f} < {need}")

# Colour vision. Each chart colour is simulated for the three kinds of dichromacy (Machado, Oliveira and
# Fernandes 2009, full severity) and compared with the others in CIELAB. The gds-only categorical series 1 to 5
# must stay apart; 6 to 8 are reported, because a chart with more than five series needs a second cue anyway.
# The five sector colours are Figma's: reported as delivered.
CVD = {
    "normal": [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
    "protanopia": [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
    "deuteranopia": [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
    "tritanopia": [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]],
}
CVD_MIN = 12.0

def linear_rgb(c):
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c[:3]]

def lab(c, m):
    r, g, b = linear_rgb(c)
    r, g, b = [min(1, max(0, m[i][0] * r + m[i][1] * g + m[i][2] * b)) for i in range(3)]
    x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047
    y = 0.2126 * r + 0.7152 * g + 0.0722 * b
    z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883
    f = lambda t: t ** (1 / 3) if t > 0.008856 else 7.787 * t + 16 / 116
    return (116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z)))

def delta_e(a, b, m):
    la, lb = lab(a, m), lab(b, m)
    return sum((p - q) ** 2 for p, q in zip(la, lb)) ** 0.5

def closest(colours, m, upto=None):
    worst = (999, None)
    for i in range(len(colours)):
        for j in range(i + 1, upto or len(colours)):
            d = delta_e(colours[i][1], colours[j][1], m)
            if d < worst[0]:
                worst = (d, f"{colours[i][0]} and {colours[j][0]}")
    return worst

resolve = resolver(DEFAULT_TOOL)
series = [(str(n), resolve(f"data.categorical.{n}")) for n in range(1, 9)]
sectors = [(s, resolve(f"data.sector.{s}")) for s in ("stationary-energy", "transportation", "waste", "ippu", "afolu")]
for kind, m in CVD.items():
    core, every, sector = closest(series[:5], m), closest(series, m), closest(sectors, m)
    report.append(f"categorical 1-5, {kind}: closest {core[1]} at {core[0]:.1f} (min {CVD_MIN}){'' if core[0] >= CVD_MIN else '  FAIL'}")
    report.append(f"categorical 1-8, {kind}: closest {every[1]} at {every[0]:.1f}{'' if every[0] >= CVD_MIN else '  watch: needs a second cue'}")
    report.append(f"sectors, {kind}: closest {sector[1]} at {sector[0]:.1f} (min {CVD_MIN}){'' if sector[0] >= CVD_MIN else '  as delivered, below the minimum'}")
    if core[0] < CVD_MIN:
        errors.append(f"colour vision {kind}: categorical {core[1]} are {core[0]:.1f} apart < {CVD_MIN}")

print(f"tokens: tier1 {len(prim)}, tier2 base {len(base)}, colour {len(color)}, tool {len(tools[DEFAULT_TOOL])} x {len(tools)} tools, tier3 {len(comp)}, deprecated {len(deprecated['tokens'])}")
print("\n".join(report))
if errors:
    print("\nERRORS:")
    print("\n".join(errors))
    sys.exit(1)
print("\nOK: all rules pass")
