// Writes registry.json from the source, so the shadcn registry never drifts from the components.
// `npm run registry:build` runs this, then `shadcn build` turns it into public/r/<name>.json.
// Products install items with `npx shadcn add @kamino/<name>`.

import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { basename, join } from "node:path"

const BASE_URL = process.env.KAMINO_REGISTRY_URL ?? "https://kaminods.vercel.app"
const root = new URL("..", import.meta.url).pathname

// Imports that a product already has, so they aren't listed as dependencies.
const provided = new Set(["react", "react-dom", "next"])

const url = (name) => `${BASE_URL}/r/${name}.json`

function readImports(path) {
  const source = readFileSync(join(root, path), "utf8")
  return [...source.matchAll(/from\s+"([^"]+)"/g)].map((match) => match[1])
}

function packageName(specifier) {
  const parts = specifier.split("/")
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]
}

// Turns a file's imports into npm dependencies and other registry items.
function dependenciesOf(path) {
  const dependencies = new Set()
  const registryDependencies = new Set()
  for (const specifier of readImports(path)) {
    if (specifier.startsWith("@/components/ui/")) {
      registryDependencies.add(url(basename(specifier)))
    } else if (specifier.startsWith("@/lib/") || specifier.startsWith("@/hooks/")) {
      registryDependencies.add(url(basename(specifier)))
    } else if (!specifier.startsWith(".") && !specifier.startsWith("@/")) {
      const name = packageName(specifier)
      if (!provided.has(name)) dependencies.add(name)
    }
  }
  return {
    ...(dependencies.size && { dependencies: [...dependencies].sort() }),
    ...(registryDependencies.size && {
      registryDependencies: [...registryDependencies].sort(),
    }),
  }
}

const sourceFiles = (dir, ext) =>
  readdirSync(join(root, dir))
    .filter((file) => file.endsWith(ext) && !file.includes(".stories."))
    .sort()

const titleCase = (name) =>
  name
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ")

const items = [
  {
    name: "theme",
    type: "registry:style",
    title: "Theme",
    description:
      "kaminoDS tokens, text styles and the neutral default theme (globals.css), plus the fonts. Install once, then restyle a product by overriding semantic tokens in its own CSS file.",
    dependencies: ["shadcn", "tw-animate-css"],
    files: [
      { path: "src/app/globals.css", type: "registry:file", target: "src/app/globals.css" },
      { path: "src/app/fonts.ts", type: "registry:file", target: "src/app/fonts.ts" },
    ],
  },
  ...sourceFiles("src/lib", ".ts").map((file) => {
    const path = `src/lib/${file}`
    const name = basename(file, ".ts")
    return {
      name,
      type: "registry:lib",
      title: titleCase(name),
      ...dependenciesOf(path),
      files: [{ path, type: "registry:lib" }],
    }
  }),
  ...sourceFiles("src/hooks", ".ts").map((file) => {
    const path = `src/hooks/${file}`
    const name = basename(file, ".ts")
    return {
      name,
      type: "registry:hook",
      title: titleCase(name),
      ...dependenciesOf(path),
      files: [{ path, type: "registry:hook" }],
    }
  }),
  ...sourceFiles("src/components/ui", ".tsx").map((file) => {
    const path = `src/components/ui/${file}`
    const name = basename(file, ".tsx")
    return {
      name,
      type: "registry:ui",
      title: titleCase(name),
      ...dependenciesOf(path),
      files: [{ path, type: "registry:ui" }],
    }
  }),
]

// One item that pulls in every component, for new products: `npx shadcn add @kamino/all`.
items.push({
  name: "all",
  type: "registry:item",
  title: "All components",
  description: "Every kaminoDS component, with the helpers they need. Install the theme separately.",
  registryDependencies: items
    .filter((item) => item.type === "registry:ui")
    .map((item) => url(item.name)),
})

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "kaminods",
  homepage: BASE_URL,
  items,
}

writeFileSync(join(root, "registry.json"), JSON.stringify(registry, null, 2) + "\n")
console.log(`registry.json: ${items.length} items`)
