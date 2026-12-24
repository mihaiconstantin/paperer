<div align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./assets/paperer-dark.svg">
        <source media="(prefers-color-scheme: light)" srcset="./assets/paperer-light.svg">
        <img alt="paperer" src="./assets/paperer-light.svg" width="220">
    </picture>
    <h1><code>paperer</code></h1>
</div>


`paperer` is a command-line interface (CLI) for scaffolding academic projects.
It provides reusable `LaTeX` templates for manuscripts and more, and a carefully
crafted [`slidev`](https://sli.dev/) theme for minimalist academic
presentations.

> [!NOTE]
>
> `paperer` is in early stages, but some templates are ready for use.
> Configuration options and styling defaults may change, and a complete
> documentation will follow.

## Getting Started

`paperer` is currently built around [`pnpm`](https://pnpm.io/) and
[`Node.js`](https://nodejs.org/).

### Requirements

To get started with `paperer`, you need the following:

- [standalone `pnpm`](https://pnpm.io/installation#using-a-standalone-script)
  version `12.30.1` or later
- [`Node.js`](https://nodejs.org/) runtime version `22.22.0` or later
- recent version of [`git`](https://git-scm.com/) for version control

> [!TIP]
>
> If you don't already have a `Node.js` runtime installed, you can use `pnpm` to
> download and manage it. You can install the long-term support (LTS) runtime
> globally using the following command:
>
> ```bash
> # Install the LTS `Node.js` runtime.
> pnpm runtime set node lts -g
> ```
>
> See the [`pnpm` documentation](https://pnpm.io/cli/runtime) for more
> information.


### Installation

Using the `pnpm` package manager, install the `paperer`
[CLI](https://en.wikipedia.org/wiki/Command-line_interface) tool directly from
GitHub:

```bash
# Install the `paperer` tool globally.
pnpm add -g "github:mihaiconstantin/paperer#path:/packages/paperer"
```

To update the `paperer` tool, run:

```bash
# Update the tool.
pnpm update -g paperer
```

## Usage

To create, for example, a new `slidev` presentation in the `talk-imps` folder,
run the command below and follow the interactive prompts:

```bash
# Create a new project in `talk-imps`.
paperer new talk-imps
```

Once created, move into the folder and start the development server:

```bash
# Move into the project folder.
cd talk-imps

# Start the development server.
paperer dev
```

The first invocation of the `paperer dev` command automatically installs the
required dependencies. Next, edit `presentation/slides.md`, replace
`presentation/public/logo.svg` with your own logo and see the changes live in
your browser.

When you are ready to deploy your presentation, build it using `paperer build`
and deploy the contents of the `dist` folder on your choice of hosting platform
(e.g., [GitHub Pages](https://docs.github.com/en/pages),
[Netlify](https://www.netlify.com/), [Vercel](https://vercel.com/), etc.).

> [!TIP]
>
> Run `paperer list` to view all available templates, and see the [CLI
> project](packages/paperer/README.md) for more information.

## Project Overview

```tree
paperer/
├── assets/                      → repository assets (e.g., logos)
├── packages/
│   ├── paperer/                 → CLI and templates for scaffolding
│   ├── slidev-theme-paperer/    → `slidev` theme
│   └── slidev-addon-execution/  → browser code execution addon
├── playground/                  → local development playground
└── skills/                      → agent skills for `paperer` workflows
```

### Packages

- [`packages/paperer`](packages/paperer/README.md) • CLI and templates for
  scaffolding new projects
- [`packages/slidev-theme-paperer`](packages/slidev-theme-paperer/README.md) •
  `slidev` theme used by default `paperer` presentations
- [`packages/slidev-addon-execution`](packages/slidev-addon-execution/README.md) •
  `slidev` addon for executing code (i.e., currently `R`) in the browser

## License

The code in this repository is licensed under the [MIT](LICENSE) license.
