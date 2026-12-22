# Docs

The design thinking lives outside the repository so designers and partners can read it without GitHub:

| Document             | What                                                     | Where                                                     |
| -------------------- | -------------------------------------------------------- | --------------------------------------------------------- |
| Design principles    | The 17 principles, brand-application checklist, timeline | https://claude.ai/artifact/YXpw4QWUCALTg9r4HBDaA8         |
| Tokens, visually     | Naming, ladders, anatomy, live previews                  | https://claude.ai/artifact/GHkWLkqbgxJWoTEDcr1QJp         |
| Brand swap simulator | The December scenario, today                             | https://claude.ai/artifact/T9J1LKgcwtS4ELpxFjxEBa         |
| Decision log         | Dated decisions, structure, plan, open questions         | https://app.notion.com/p/40ceb557728b8163be19fb3472bd19a0 |
| Compendium           | Everything linked                                        | https://claude.ai/artifact/VKoUYR4mszTj4XDE1Z4B7s         |

The published site, https://open-earth-foundation.github.io/gds-ds/, is this repository's Storybook: the Overview and Tokens pages (colour, type, space and shape, tool themes, layers, icons, deprecated names) are in `packages/react/src/docs/` and read the built tokens, so they follow every change. `.github/workflows/pages.yml` publishes it on every push to `main`.

In the repository, next to the code:

- [`handoff-1.0.md`](./handoff-1.0.md): for developers. What 1.0 is, how to install and import it, how to move from 0.1.2.
- [`rollout-1.0.md`](./rollout-1.0.md): how 1.0 went out and how applications move to it: the stages, what is left, who decides.
- [`review-1.0.md`](./review-1.0.md): the guide for reviewing the 1.0 branch in Storybook before it is pushed.
- [`figma-parity.md`](./figma-parity.md): the 1508 Figma file against the code, component by component, what is not in Figma, and the open points for 1508.
- [`figma-parity-tokens.md`](./figma-parity-tokens.md): the same for tokens, generated from the build: matches, old names, changed values, contrast as delivered.
- [`component-conventions.md`](./component-conventions.md): from a Figma component to props, markup, naming, state, tokens a component may read, and the done checklist.
- [`releasing.md`](./releasing.md): changesets, the Version packages pull request, deprecation, tags and releases, installing the packages.
- [`brand-application.md`](./brand-application.md): the interim brand built before the Figma file existed. Superseded; kept as the record.
- [`../packages/tokens/TOKENS.md`](../packages/tokens/TOKENS.md): the token rules.
- Each component's `README.md` under `packages/react/src/components/`.
