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

Products live in their own repos. Each one pulls in kaminoDS, then adds its own theme by overriding the semantic colour tokens from `src/app/globals.css`, plus its own product code. Nothing product-specific belongs in this repo.

## Contributing

The rules for tokens, components and stories are in [AGENTS.md](AGENTS.md).
