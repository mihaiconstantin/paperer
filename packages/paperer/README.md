# `paperer`

`paperer` is a command-line interface (CLI) for scaffolding academic projects
from curated templates. A template contains the files for a project, such as a
manuscript, presentation, course repository, or more.

## Available Templates

- [`slides/slidev-paperer`](https://github.com/mihaiconstantin/paperer/tree/main/packages/paperer/templates/slides/slidev-paperer)
  • For creating teaching and research presentations with
  [`slidev`](https://sli.dev/) and the default
  [`paperer` theme](https://github.com/mihaiconstantin/paperer/blob/main/packages/slidev-theme-paperer/README.md).

Run `paperer list` to see the templates available in your installed version.

### Contributing a Template

To contribute a template, put the files for the new project under
`templates/<kind>/<technology>-<resource-identifier>/`. Add a `template.json`
manifest validated against the [template
schema](https://raw.githubusercontent.com/mihaiconstantin/paperer/main/packages/paperer/schemas/template.schema.json)
to declare its description, file renames (e.g., `_gitignore` to `.gitignore`),
and next steps. If the template supports `paperer` project commands, also add a
`paperer.json` manifest validated against the [project
schema](https://raw.githubusercontent.com/mihaiconstantin/paperer/main/packages/paperer/schemas/paperer.schema.json).

## Requirements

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

## Install

For the time being, install the `paperer` CLI directly from GitHub:

```bash
# Install `paperer` globally.
pnpm add -g "github:mihaiconstantin/paperer#path:/packages/paperer"
```

Run `paperer --version` to check the installed version. To update `paperer`, run
`paperer self-update`. The `self-update` command runs `pnpm update -g paperer`.

## Getting Started

Run `paperer new` and follow the interactive prompts to create a project. You
can pass the folder name for the project as an argument. Please note that
`paperer` does not overwrite an existing folder.

### Create a `slidev` Presentation

For example, using the following commands you can create a `slidev` presentation
with the `paperer` theme in the `talk-imps` folder:

```bash
# Create a new project in `talk-imps`.
paperer new talk-imps --template slides/slidev-paperer

# Move into the project folder.
cd talk-imps
```

To start the development server run:

```bash
# Start the development server.
paperer dev
```

> [!NOTE]
>
> The first run of `paperer dev` also installs the required dependencies.

From this point forward, you can add your content to `presentation/slides.md`,
replace `presentation/public/logo.svg` with your own logo, and preview the
presentation in your browser, powered by [`slidev`](https://sli.dev/).

## Commands

Below you can find the main commands available in the `paperer` CLI.

| Command                | Description                                      |
| ---------------------- | ------------------------------------------------ |
| `paperer`              | Show concise usage help.                         |
| `paperer new [folder]` | Create a project in a new folder.                |
| `paperer list`         | List the bundled templates.                      |
| `paperer dev`          | Start the project's development or preview loop. |
| `paperer build`        | Build the project's primary output artifact.     |
| `paperer export`       | Export the project to a secondary format.        |
| `paperer update`       | Update the project's dependencies.               |
| `paperer self-update`  | Update the globally installed CLI.               |
| `paperer --help`       | Show command help.                               |
| `paperer --version`    | Show the installed version.                      |

> [!NOTE]
>
> The commands `paperer dev`, `paperer build`, `paperer export`, and `paperer
> update` are intended to be run inside a project folder created by `paperer
> new`. Which commands are available depends on the template type. See
> `paperer.json` in your project folder for the commands the project supports.

### Non-Interactive Use

Pass `--yes` or `-y` and supply a folder name to skip the prompts.

```bash
paperer new lab-meeting --yes \
    --template slides/slidev-paperer \
    --no-git
```

For the command above:

- The `--template` option accepts an ID from `paperer list`. It defaults to
  `slides/slidev-paperer`.
- The `--git` flag can be used to initialize a repository with `git`.
  Conversely, the `--no-git` flag can be used to skip this step.

### Forward Options

Templates can be of different types (e.g., `slidev`, `LaTeX`, etc.) and each
type can use different tools behind the same `paperer` commands. You can use
those tools directly. However, you can also use `paperer` and pass options to
the underlying tool using `--`. For example, to host the `slidev` presentation
created earlier under `/lab-meeting/`, run:

```bash
paperer build -- --base /lab-meeting/
```

## License

The code in this package is licensed under the
[MIT](https://github.com/mihaiconstantin/paperer/blob/main/packages/paperer/LICENSE)
license.
