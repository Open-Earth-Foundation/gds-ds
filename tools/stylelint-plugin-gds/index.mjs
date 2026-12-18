// @open-earth-foundation/stylelint-plugin-gds
//
// gds/no-raw-values: in component stylesheets every color and every length comes from a token.
// This is the enforcement of TOKENS.md section 8 ("anyone can create an alias, nobody can create a value")
// at the point where values are used, not only where they are defined.
//
// Reports:
//   - a color literal: #hex, rgb()/hsl()/oklch()/color(), or a named color (currentColor and transparent are fine)
//   - a length with a unit: 12px, 0.5rem, 1em, 2vw... (0 is fine, unitless numbers and percentages are fine)
//   - a duration: 200ms, .3s
//   - var() whose property does not start with --gds- (except names listed in allowVariables,
//     for the variables a behavior library sets at runtime)
//
// Allowed inside calc(): the same rules apply to each operand.
//
// gds/no-deprecated-tokens, gds/no-primitive-tokens and gds/no-unknown-tokens are at the end of this file.

import stylelint from 'stylelint';
import valueParser from 'postcss-value-parser';

const ruleName = 'gds/no-raw-values';
const messages = stylelint.utils.ruleMessages(ruleName, {
  color: (v) => `Raw color "${v}". Use a token: var(--gds-color-…) or a component alias.`,
  length: (v) =>
    `Raw length "${v}". Use a token: var(--gds-space-…), var(--gds-size-…), var(--gds-radius-…).`,
  duration: (v) => `Raw duration "${v}". Use var(--gds-motion-duration-…).`,
  foreignVar: (v) => `"${v}" is not a GDS variable. Only --gds-* custom properties are allowed.`,
});
const meta = {
  url: 'https://github.com/Open-Earth-Foundation/gds-ds/tree/main/tools/stylelint-plugin-gds',
};

const NAMED_COLORS = new Set(
  'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen'.split(
    ' ',
  ),
);
const COLOR_FUNCTIONS = new Set([
  'rgb',
  'rgba',
  'hsl',
  'hsla',
  'hwb',
  'lab',
  'lch',
  'oklab',
  'oklch',
  'color',
  'color-mix',
]);
const LENGTH =
  /^[+-]?(\d*\.)?\d+(px|rem|em|ch|ex|vw|vh|vmin|vmax|cm|mm|in|pt|pc|svh|lvh|dvh|svw|lvw|dvw)$/i;
const DURATION = /^[+-]?(\d*\.)?\d+(ms|s)$/i;
const ZERO = /^[+-]?0*(\.0+)?(px|rem|em|ch|ex|vw|vh|vmin|vmax|cm|mm|in|pt|pc|ms|s)?$/i;

// Properties where a raw value is not a design decision.
const IGNORED_PROPERTIES = new Set([
  'content',
  'quotes',
  'counter-reset',
  'counter-increment',
  'font-feature-settings',
  'grid-area',
  'grid-template-areas',
]);

const rule =
  (primary, secondaryOptions = {}) =>
  (root, result) => {
    const valid = stylelint.utils.validateOptions(result, ruleName, {
      actual: primary,
      possible: [true],
    });
    if (!valid || !primary) return;
    const ignoreProperties = new Set([
      ...IGNORED_PROPERTIES,
      ...(secondaryOptions.ignoreProperties ?? []),
    ]);
    // Variables a behavior library sets at runtime (Base UI: --active-tab-left, --anchor-width, ...).
    const allowedVariables = (secondaryOptions.allowVariables ?? []).map((p) =>
      p instanceof RegExp
        ? p
        : new RegExp(`^${p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`),
    );

    root.walkDecls((decl) => {
      if (ignoreProperties.has(decl.prop)) return;
      // Custom property definitions in a module are themselves values; only allow them to alias tokens.
      const report = (message) =>
        stylelint.utils.report({ ruleName, result, node: decl, message, word: decl.value });

      valueParser(decl.value).walk((node) => {
        if (node.type === 'function') {
          const fn = node.value.toLowerCase();
          if (fn === 'var') {
            const name = node.nodes[0]?.value ?? '';
            if (!name.startsWith('--gds-') && !allowedVariables.some((re) => re.test(name)))
              report(messages.foreignVar(name));
            return false; // do not descend into fallbacks; the token is the value
          }
          if (fn === 'url') return false;
          if (COLOR_FUNCTIONS.has(fn)) {
            report(messages.color(valueParser.stringify(node)));
            return false;
          }
          return true; // calc(), min(), clamp(): check each operand
        }
        if (node.type !== 'word') return;
        const w = node.value;
        const lower = w.toLowerCase();
        if (/^#[0-9a-f]{3,8}$/i.test(w) || NAMED_COLORS.has(lower))
          return report(messages.color(w));
        if (ZERO.test(w)) return;
        if (LENGTH.test(w)) return report(messages.length(w));
        if (DURATION.test(w)) return report(messages.duration(w));
      });
    });
  };

rule.ruleName = ruleName;
rule.messages = messages;
rule.meta = meta;

// The two rules below read lists the token build writes (@open-earth-foundation/gds-tokens/meta), passed in
// as options so this plugin does not depend on the tokens package.
const gdsVariables = (decl, each) =>
  valueParser(decl.value).walk((node) => {
    if (node.type === 'function' && node.value.toLowerCase() === 'var' && node.nodes[0])
      each(node.nodes[0].value);
  });

// gds/no-deprecated-tokens: a name kept for old code (TOKENS.md section 7) is not written in new code.
//   'gds/no-deprecated-tokens': [true, { deprecated: meta.deprecated }]   { old name: name to use }
const deprecatedRuleName = 'gds/no-deprecated-tokens';
const deprecatedMessages = stylelint.utils.ruleMessages(deprecatedRuleName, {
  deprecated: (v, use) => `"${v}" is deprecated. Use ${use}.`,
});
const deprecatedRule =
  (primary, secondaryOptions = {}) =>
  (root, result) => {
    const valid = stylelint.utils.validateOptions(result, deprecatedRuleName, {
      actual: primary,
      possible: [true],
    });
    if (!valid || !primary) return;
    const deprecated = secondaryOptions.deprecated ?? {};
    root.walkDecls((decl) =>
      gdsVariables(decl, (name) => {
        if (Object.hasOwn(deprecated, name))
          stylelint.utils.report({
            ruleName: deprecatedRuleName,
            result,
            node: decl,
            message: deprecatedMessages.deprecated(name, deprecated[name]),
            word: name,
          });
      }),
    );
  };
deprecatedRule.ruleName = deprecatedRuleName;
deprecatedRule.messages = deprecatedMessages;
deprecatedRule.meta = meta;

// gds/no-primitive-tokens: a component reads roles (tier 2) and its own aliases (tier 3), never a raw step
// of tier 1 (TOKENS.md section 3). `allow` lists the tier 1 scales that have no role above them.
//   'gds/no-primitive-tokens': [true, { primitives: meta.primitives, allow: ['--gds-z-*'] }]
const primitiveRuleName = 'gds/no-primitive-tokens';
const primitiveMessages = stylelint.utils.ruleMessages(primitiveRuleName, {
  primitive: (v) =>
    `"${v}" is a tier 1 value. Use the tier 2 role or a component alias that points at it.`,
});
const primitiveRule =
  (primary, secondaryOptions = {}) =>
  (root, result) => {
    const valid = stylelint.utils.validateOptions(result, primitiveRuleName, {
      actual: primary,
      possible: [true],
    });
    if (!valid || !primary) return;
    const primitives = new Set(secondaryOptions.primitives ?? []);
    const allowed = (secondaryOptions.allow ?? []).map(
      (p) => new RegExp(`^${p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`),
    );
    root.walkDecls((decl) =>
      gdsVariables(decl, (name) => {
        if (primitives.has(name) && !allowed.some((re) => re.test(name)))
          stylelint.utils.report({
            ruleName: primitiveRuleName,
            result,
            node: decl,
            message: primitiveMessages.primitive(name),
            word: name,
          });
      }),
    );
  };
primitiveRule.ruleName = primitiveRuleName;
primitiveRule.messages = primitiveMessages;
primitiveRule.meta = meta;

// gds/no-unknown-tokens: a --gds- name that the token build does not write is a typo or a removed token, and
// in CSS it fails silently. `known` is the list of names the build writes.
//   'gds/no-unknown-tokens': [true, { known: meta.names }]
const unknownRuleName = 'gds/no-unknown-tokens';
const unknownMessages = stylelint.utils.ruleMessages(unknownRuleName, {
  unknown: (v) => `"${v}" is not a token the build writes. Check the name in variables.css.`,
});
const unknownRule =
  (primary, secondaryOptions = {}) =>
  (root, result) => {
    const valid = stylelint.utils.validateOptions(result, unknownRuleName, {
      actual: primary,
      possible: [true],
    });
    if (!valid || !primary) return;
    const known = new Set(secondaryOptions.known ?? []);
    root.walkDecls((decl) =>
      gdsVariables(decl, (name) => {
        if (name.startsWith('--gds-') && !known.has(name))
          stylelint.utils.report({
            ruleName: unknownRuleName,
            result,
            node: decl,
            message: unknownMessages.unknown(name),
            word: name,
          });
      }),
    );
  };
unknownRule.ruleName = unknownRuleName;
unknownRule.messages = unknownMessages;
unknownRule.meta = meta;

export default [
  stylelint.createPlugin(unknownRuleName, unknownRule),
  stylelint.createPlugin(ruleName, rule),
  stylelint.createPlugin(deprecatedRuleName, deprecatedRule),
  stylelint.createPlugin(primitiveRuleName, primitiveRule),
];
export { ruleName, messages, deprecatedRuleName, primitiveRuleName, unknownRuleName };
