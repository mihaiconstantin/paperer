# `paperer` theme for `slidev`

`slidev-theme-paperer` is a [`slidev`](https://sli.dev/) theme for academic
teaching and research presentations. It provides structured layouts emphasizing
the content, progressive content reveals, interactive components, embedded web
resources, source annotations, and adaptive colors for light and dark modes.

> **Work in progress.** This theme is under active development, but ready for
> presentations. Configuration options and styling defaults may change. A more
> complete documentation will be provided in the future.

## Install

To use this theme, you need to have a [`slidev`](https://sli.dev/) project set
up. If you haven't done so, follow [this guide](https://sli.dev/guide/) to get
started. Then, in your `slidev` project, install the theme from GitHub directly
using `pnpm` as follows:

```bash
# Install the theme.
pnpm add "github:mihaiconstantin/paperer#path:/packages/slidev-theme-paperer"
```

Set the [theme](https://sli.dev/guide/theme-addon#use-theme) in the
[headmatter](https://sli.dev/custom/) of `slides.md`:

```yaml
---
theme: paperer
---
```

The theme includes the [Roboto](https://fonts.google.com/specimen/Roboto) and
[Fira Code](https://fonts.google.com/specimen/Fira+Code) variable fonts and the
[Lucide](https://lucide.dev/) icon collection as dependencies.

> [!NOTE]
>
> You can override the default fonts by specifying your own in the headmatter of
> `slides.md`. See the [Configure Fonts](https://sli.dev/custom/config-fonts)
> section of the `slidev` documentation for details.

## Getting Started

Save your logo as `public/logo.svg` and add the example slide below in your
`slides.md` file:

````md
---
theme: paperer
title: Example `paperer` Slide
title-template: "%s"
comark: true
selectable: true
layout: minimal
slide-title: Welcome to `paperer`
slide-subtitle: Example `paperer` Slide
columns: [1, 1.25]
areas:
    - h1 h2
    - c1 c2
area-classes:
    c1: card-list-mute-prior card-list-collapse-prior
reveal:
    c1: 1
    h2: 5
    c2: 5
---

::heading-1::
Press <kbd>Space</kbd> or <kbd>→</kbd> to continue...

::card-1::

<v-clicks depth="1">

- [structured area-based layouts]{.text-darkblue .font-300}
    - configurable grid composed of headings and cards
    - independent styling of each area
- [progressive reveals]{.text-darkyellow .font-300}
    - automatic muting of previous items
    - automatic collapsing of nested lists
    - and more...
- [rich content formatting]{.text-darkred .font-300}
    - adaptive colors and [highlighted text]{.mark}
    - secondary annotations [(e.g., additional details)]{.detail}
    - [pretty external links](https://sli.dev/){.link-external}

</v-clicks>

<div v-click="4" class="mt-[var(--paperer-content-gap)]">

> [!TIP]
>
> Customize typography, spacing and appearance through the `CSS` API.

</div>

::heading-2::
A silly linear regression example...

::card-2::

Estimate the relationship between a predictor $x$ and an outcome $y$:

$$
\col{darkblue}{\hat{y}} = \col{darkgreen}{\beta_0} + \col{darkred}{\beta_1}x
$$

| Parameter | Estimate |
| :-------- | :------: |
| Intercept |   1.25   |
| Slope     |   0.85   |

```python
# Import the libraries.
from sklearn.linear_model import LinearRegression

# Create a linear regression model.
model = LinearRegression()

# Fit the model to the data.
model.fit(X, y)
```

<SlideSource
    text="scikit-learn • Linear Regression"
    url="https://scikit-learn.org/stable/modules/linear_model.html"
    right="1px"
    bottom="1px"
/>

::overlay::

<SlidePopover
    v-click="6"
    effect="blur-darken"
    width="40%"
    card-class="popover-question"
>

What would you like to learn more?

</SlidePopover>
````

Then start the `slidev` development server using `pnpm dev` and check out the
slide in your browser.

## Customization

Paperer provides a public
[`CSS`](https://developer.mozilla.org/en-US/docs/Web/CSS) API. To use it, create
a `styles/index.css` file in your presentation directory and override the
desired `CSS` custom properties. For example:

```css
/* Contents of `styles/index.css` */

/* Customize the appearance of the presentation */
:root {
    --paperer-slide-font-size: 1.1rem;
    --paperer-slide-line-height: 1.4;
    --paperer-card-padding: 1rem;
    --paperer-content-gap: 0.5rem;
    --paperer-list-gap-1: 0.35em;
    --paperer-table-font-size: 0.85em;
}

/* Write your custom classes or override existing ones. */
:where(.slidev-layout) {
    /* Remove the area shadows. */
    :is(.heading, .card) {
        box-shadow: none;
    }

    /* ... */
}
```

Below you can find a summary of the most relevant `CSS` variables and their
default values.

| `CSS` variable                 | Default   | Description                                  |
| ------------------------------ | --------- | -------------------------------------------- |
| `--paperer-slide-font-size`    | `1rem`    | Base slide font size                         |
| `--paperer-slide-line-height`  | `1.35`    | Base slide line height                       |
| `--paperer-slide-inset-inline` | `2.75rem` | Shared horizontal slide inset                |
| `--paperer-slide-column-gap`   | `1.25rem` | Spacing between layout columns               |
| `--paperer-slide-row-gap`      | `1rem`    | Spacing between layout rows                  |
| `--paperer-card-padding`       | `0.8rem`  | Internal card padding                        |
| `--paperer-card-border-radius` | `0.45rem` | Shared component corner radius               |
| `--paperer-content-gap`        | `0.75rem` | Spacing between content blocks               |
| `--paperer-list-gap-1`         | `0.45em`  | Spacing between top-level list items         |
| `--paperer-table-font-size`    | `0.85em`  | Table font size                              |
| `--paperer-table-line-height`  | `initial` | Table line height                            |
| `--paperer-alert-content-gap`  | `0.3em`   | Spacing between content blocks inside alerts |

For the complete set of configuration properties and their defaults, please see
[`styles/api.css`](https://github.com/mihaiconstantin/paperer/blob/main/packages/slidev-theme-paperer/styles/api.css).
Moreover, the
[`styles/utilities.css`](https://github.com/mihaiconstantin/paperer/blob/main/packages/slidev-theme-paperer/styles/utilities.css)
file contains additional utility classes for styling individual elements and
layout areas.

## License

The code in this package is licensed under the
[MIT](https://github.com/mihaiconstantin/paperer/blob/main/packages/slidev-theme-paperer/LICENSE)
license.
