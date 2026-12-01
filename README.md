# kaminoDS

A design system in code. Components, design tokens, a neutral default theme and Storybook docs.

Built with Next.js, Tailwind CSS, shadcn/ui on Base UI, and Storybook.

## Getting started

```bash
npm install
npm run storybook
```

Storybook opens at [http://localhost:6006](http://localhost:6006). It is the reference for every component, with usage guidelines on each docs page.

## Using kaminoDS in a product

Products live in their own repos and copy kaminoDS components in through its [shadcn registry](https://ui.shadcn.com/docs/registry). Copies belong to the product, and nothing flows back here.

1. Add the registry to the product's `components.json`:

   ```json
   "registries": {
     "@kamino": "https://kaminods.vercel.app/r/{name}.json"
   }
   ```

2. Install the theme once, then any components:

   ```bash
   npx shadcn add @kamino/theme
   npx shadcn add @kamino/button @kamino/card
   ```

   Or install every component at once with `npx shadcn add @kamino/all`.

3. Restyle the product in its own CSS file by overriding the semantic tokens from `globals.css`, such as `--color-action-primary`. Don't edit the copied files to change the look.

To pick up a newer version of a component, run the same command again with `--overwrite`. Check the diff before committing, as it replaces any local changes.

The full list of items is at [kaminods.vercel.app/r/registry.json](https://kaminods.vercel.app/r/registry.json).

## Contributing

The rules for tokens, components and stories are in [AGENTS.md](AGENTS.md).
