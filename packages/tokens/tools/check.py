"""Checks the GDS token files against TOKENS.md sections 3, 5 and 8: tiers, mode parity, naming, the brand ramps,
contrast on the pairs of roles components put together, and colour vision on the chart colours. Run from packages/tokens."""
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
light = walk(load(T / "semantic/color.light.tokens.json"))
dark = walk(load(T / "semantic/color.dark.tokens.json"))
comp = walk(load(T / "components.tokens.json"))
sem = {**base, **light}

errors = []

# tier 1: no references
for p, t in prim.items():
    if refs(t["$value"]):
        errors.append(f"tier1 has reference: {p}")

# tier 2: references into tier 1 only, all resolve
for name, tier in (("base", base), ("light", light), ("dark", dark)):
    for p, t in tier.items():
        rs = refs(t["$value"])
        if not rs and name != "base":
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

# mode parity
if set(light) != set(dark):
    errors.append(f"mode parity: only in light {sorted(set(light)-set(dark))}; only in dark {sorted(set(dark)-set(light))}")

# naming grammar
grammar = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*(\.[a-z0-9]+(-[a-z0-9]+)*)+$")
for p in list(prim) + list(sem) + list(dark) + list(comp):
    if not grammar.match(p):
        errors.append(f"naming: {p}")

# ---------- colour (TOKENS.md section 5) ----------

def lum(hex_):
    h = hex_.lstrip("#")[:6]
    rgb = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]

def contrast(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)

report = []

# Brand ramps: 11 steps each, 1 lightest to 11 darkest, as the guideline delivers them.
HUES = ("navy", "blue", "green", "lime", "yellow", "red", "purple", "orange", "pink", "ultramarine")
for hue in HUES:
    steps = [prim.get(f"color.{hue}.{n}", {}).get("$value") for n in range(1, 12)]
    if None in steps:
        errors.append(f"ramp color.{hue} needs steps 1 to 11")
        continue
    if any(lum(steps[i]) <= lum(steps[i + 1]) for i in range(10)):
        errors.append(f"ramp color.{hue} does not darken from 1 to 11")

# Glow colours are a ramp step at opacity.glow, and nothing else.
glow_alpha = f"{round(prim['opacity.glow']['$value'] * 255):02x}"
for p, t in prim.items():
    m = re.match(r"^color\.alpha\.([a-z]+)-(\d+)\.(\d+)$", p)
    if m:
        hue, step, pct = m.groups()
        want = prim.get(f"color.{hue}.{step}", {}).get("$value", "?") + glow_alpha
        if t["$value"] != want or int(pct) != round(prim["opacity.glow"]["$value"] * 100):
            errors.append(f"{p} is {t['$value']}, expected color.{hue}.{step} at opacity.glow = {want}")
    m = re.match(r"^gradient\.glow\.([a-z]+)$", p)
    if m:
        base6 = prim.get(f"color.{m.group(1)}.6", {}).get("$value", "?")
        stops = t["$value"]
        if any(s["color"][:7] != base6 for s in stops):
            errors.append(f"{p}: every stop must be color.{m.group(1)}.6 ({base6}) with its own alpha")
        if [s["position"] for s in stops] != sorted(s["position"] for s in stops) or stops[-1]["color"][7:] != "00":
            errors.append(f"{p}: stops must run outwards and end transparent")

# Contrast is checked where colours meet: on the pairs of roles a component puts together, in both modes.
# (fg role, bg role, minimum). 4.5 is body text, 3 is large text, icons and the edges of controls.
PAIRS = [
    ("text.primary", "surface.page", 4.5), ("text.secondary", "surface.page", 4.5),
    ("text.tertiary", "surface.page", 3.0), ("text.link", "surface.page", 4.5),
    ("icon.primary", "surface.page", 3.0), ("icon.secondary", "surface.page", 3.0),
    ("border.focus", "surface.page", 3.0), ("interactive.selected.bg", "surface.page", 3.0),
    ("text.primary", "surface.base", 4.5), ("text.primary", "surface.subtle", 4.5),
    ("text.primary", "surface.muted", 4.5), ("text.primary", "surface.emphasized", 4.5),
    ("text.secondary", "surface.base", 4.5), ("text.secondary", "surface.subtle", 4.5),
    ("text.secondary", "surface.muted", 4.5),
    ("text.tertiary", "surface.base", 3.0),
    ("text.link", "surface.base", 4.5), ("text.link", "surface.subtle", 4.5),
    ("text.inverse", "surface.inverse", 4.5),
    ("icon.primary", "surface.base", 3.0), ("icon.secondary", "surface.base", 3.0),
    ("icon.secondary", "surface.subtle", 3.0),
    ("border.focus", "surface.base", 3.0), ("border.focus", "surface.subtle", 3.0),
    ("interactive.fg", "interactive.default", 4.5), ("interactive.fg", "interactive.hover", 4.5),
    ("interactive.fg", "interactive.active", 4.5),
    ("interactive.subtle.fg", "interactive.subtle.default", 4.5),
    ("interactive.subtle.fg", "interactive.subtle.hover", 4.5),
    ("interactive.subtle.fg", "interactive.subtle.active", 4.5),
    ("interactive.selected.fg", "interactive.selected.bg", 4.5),
    ("interactive.selected.subtle-fg", "interactive.selected.subtle-bg", 4.5),
    ("interactive.selected.bg", "surface.base", 3.0),  # navy is the accent: indicators, checks, bands
    ("interactive.selected.bg", "surface.subtle", 3.0),
    ("ai.fg", "ai.bg", 4.5), ("ai.marker", "ai.bg", 3.0),
    ("text.inverse", "status.critical.solid", 4.5),  # the destructive button
    ("data.label", "surface.base", 4.5),
]
PAIRS += [
    ("text.heading", "surface.page", 4.5), ("text.heading", "surface.base", 4.5), ("text.heading", "surface.subtle", 4.5),
    ("interactive.strong.fg", "interactive.strong.default", 4.5), ("interactive.strong.fg", "interactive.strong.hover", 4.5),
    ("interactive.strong.fg", "interactive.strong.active", 4.5),
    ("interactive.selected.subtle-fg", "surface.emphasized", 4.5),  # a tab under the pointer
]
for step in ("draft", "working", "ready"):
    PAIRS += [(f"workflow.{step}", "surface.page", 4.5), (f"workflow.{step}", "surface.base", 4.5)]
TONES = ("navy", "blue", "green", "lime", "yellow", "purple", "neutral")
for tone in TONES:
    # fg carries text on the tint and on the page; on the fill it carries an icon.
    PAIRS += [(f"tone.{tone}.fg", f"tone.{tone}.tint", 4.5), (f"tone.{tone}.fg", "surface.page", 4.5),
              (f"tone.{tone}.fg", "surface.base", 4.5), (f"tone.{tone}.fg", f"tone.{tone}.fill", 3.0)]
for status in ("good", "warning", "critical", "info", "neutral"):
    PAIRS += [(f"status.{status}.fg", f"status.{status}.bg", 4.5),
              (f"status.{status}.solid", "surface.base", 3.0)]
# Reported, not enforced: pairs we know about and have decided to live with for now.
WATCH = [
    ("text.inverse", "status.good.solid", 4.5), ("text.inverse", "status.warning.solid", 4.5),
    ("text.inverse", "status.info.solid", 4.5), ("text.inverse", "status.neutral.solid", 4.5),
    ("interactive.default", "surface.base", 3.0),  # a yellow button is carried by its label, not its edge
]
# A node's outline is the brand hue. Its caption says what the outline means, so the outline is not held to 3:1.
WATCH += [(f"tone.{tone}.line", "surface.page", 3.0) for tone in TONES]

def resolver(tier):
    def resolve(role):
        r = refs(tier[f"color.{role}"]["$value"])
        return prim[r[0]]["$value"]
    return resolve

for mode, tier in (("light", light), ("dark", dark)):
    resolve = resolver(tier)
    for fg, bg, need in PAIRS:
        c = contrast(resolve(fg), resolve(bg))
        flag = "" if c >= need else "  FAIL"
        report.append(f"{mode} {fg} on {bg}: {c:.2f} (min {need}){flag}")
        if c < need:
            errors.append(f"contrast {mode} {fg} on {bg} = {c:.2f} < {need}")
    for fg, bg, need in WATCH:
        c = contrast(resolve(fg), resolve(bg))
        report.append(f"{mode} {fg} on {bg}: {c:.2f} (min {need}){'' if c >= need else '  watch'}")

# Colour vision. Each chart colour is simulated for the three kinds of dichromacy (Machado, Oliveira and
# Fernandes 2009, full severity) and compared with the others in CIELAB. Series 1 to 5 must stay apart;
# 6 to 8 are reported, because a chart with more than five series needs a second cue anyway.
CVD = {
    "normal": [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
    "protanopia": [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
    "deuteranopia": [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.011820, 0.042940, 0.968881]],
    "tritanopia": [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.303900]],
}
CVD_MIN = 12.0

def linear_rgb(hex_):
    h = hex_.lstrip("#")
    return [(lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)(int(h[i:i+2], 16) / 255) for i in (0, 2, 4)]

def lab(hex_, m):
    r, g, b = linear_rgb(hex_)
    r, g, b = [min(1, max(0, m[i][0] * r + m[i][1] * g + m[i][2] * b)) for i in range(3)]
    x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047
    y = 0.2126 * r + 0.7152 * g + 0.0722 * b
    z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883
    f = lambda t: t ** (1 / 3) if t > 0.008856 else 7.787 * t + 16 / 116
    return (116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z)))

def delta_e(a, b, m):
    la, lb = lab(a, m), lab(b, m)
    return sum((p - q) ** 2 for p, q in zip(la, lb)) ** 0.5

for mode, tier in (("light", light), ("dark", dark)):
    resolve = resolver(tier)
    series = [resolve(f"data.categorical.{n}") for n in range(1, 9)]
    for kind, m in CVD.items():
        worst_core, worst_all = (999, None), (999, None)
        for i in range(8):
            for j in range(i + 1, 8):
                d = delta_e(series[i], series[j], m)
                if d < worst_all[0]:
                    worst_all = (d, f"{i + 1} and {j + 1}")
                if j < 5 and d < worst_core[0]:
                    worst_core = (d, f"{i + 1} and {j + 1}")
        flag = "" if worst_core[0] >= CVD_MIN else "  FAIL"
        report.append(f"{mode} categorical 1-5, {kind}: closest {worst_core[1]} at {worst_core[0]:.1f} (min {CVD_MIN}){flag}")
        report.append(f"{mode} categorical 1-8, {kind}: closest {worst_all[1]} at {worst_all[0]:.1f}{'' if worst_all[0] >= CVD_MIN else '  watch: needs a second cue'}")
        if worst_core[0] < CVD_MIN:
            errors.append(f"colour vision {mode} {kind}: categorical {worst_core[1]} are {worst_core[0]:.1f} apart < {CVD_MIN}")

# no full path exists in two tiers (TOKENS.md section 4)
for p in set(prim) & (set(sem) | set(dark) | set(comp)):
    errors.append(f"path in two tiers: {p}")
for p in set(sem) & set(comp):
    errors.append(f"path in two tiers: {p}")

print(f"tokens: tier1 {len(prim)}, tier2 base {len(base)}, light {len(light)}, dark {len(dark)}, tier3 {len(comp)}")
print("\n".join(report))
if errors:
    print("\nERRORS:")
    print("\n".join(errors))
    sys.exit(1)
print("\nOK: all rules pass")
