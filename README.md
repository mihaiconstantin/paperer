# `paperer` Theme

<!-- badges: start -->
<p align="center">
    <a href="https://www.repostatus.org/#active"><img src="https://www.repostatus.org/badges/latest/active.svg" alt="Repository status"/></a>
    <a href="https://github.com/mihaiconstantin/slidev-theme-paperer/releases"><img src="https://img.shields.io/github/v/release/mihaiconstantin/slidev-theme-paperer?display_name=tag&sort=semver" alt="GitHub version"/></a>
</p>
<!-- badges: end -->

`paperer` is a [`slidev`](https://sli.dev/) theme designed for academic teaching
and research presentations. It provides structured layouts, progressive content
reveals, interactive figures, embedded web content, source annotations and a
customizable visual system with adaptive colors for light and dark modes.

> **Work in progress.** `paperer` is under active development, but ready for
> presentations. Configuration options and styling defaults may change. Complete
> documentation will follow.

## Getting Started

Requires [`Node.js`](https://nodejs.org/) version `22.12` or later and [`pnpm`](https://pnpm.io/).

Create a new `slidev` presentation:

```bash
# Scaffold a presentation.
pnpm create slidev
```

Inside your presentation directory, install `paperer` from GitHub:

```bash
# Add the theme.
pnpm add github:mihaiconstantin/slidev-theme-paperer
```

The theme includes the [Roboto](https://fonts.google.com/specimen/Roboto) and
[Fira Code](https://fonts.google.com/specimen/Fira+Code) variable fonts and the
[Lucide](https://lucide.dev/) icon collection as dependencies.

## Example Slide

To get started with the example below, place your institution's logo in
`public/logo.svg` and replace the contents of `slides.md` with the following:

````md
---
theme: paperer
comark: true
title: Meet paperer
layout: base
slide-title: Meet paperer
slide-subtitle: Academic Presentations with Slidev
themeConfig:
    footer-logo: /logo.svg
    footer-logo-alt: University logo
    footer-email: you@example.com
columns: [1, 1.5]
areas:
    - h1 h2
    - c1 c2
areaClasses:
    c1: card-list-mute-prior card-list-collapse-prior
reveal:
    h2: 5
    c2: 5
---

::heading-1::
Present your ideas

::heading-2::
Present your research

::card-1::

<v-clicks depth="1" :at="1">

- [Structured layouts]{.text-darkblue .font-400}
    - configurable grid, headings and cards
    - independent styling of each area
- [Progressive reveals]{.text-darkyellow .font-400}
    - automatic muting of previous items
    - automatic collapsing of nested lists
- [Rich content formatting]{.text-darkred .font-400}
    - adaptive colors and [highlighted text]{.mark}
    - secondary annotations [(e.g., additional details)]{.detail}
    - [external links](https://sli.dev/){.link-external}

</v-clicks>

<div v-click="4" class="mt-[var(--paperer-content-gap)]">

> [!TIP]
>
> Customize typography, spacing and appearance through the `CSS` API.

</div>

::card-2::

### Linear regression

Estimate the relationship between a predictor $x$ and an outcome $y$:

$$
\col{darkblue}{\hat{y}} =
\col{darkgreen}{\beta_0} +
\col{darkred}{\beta_1}x
$$

| Parameter | Estimate |
| :-------- | -------: |
| Intercept |     1.25 |
| Slope     |     0.85 |

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()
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
    effect="blur"
    width="40%"
    card-class="popover-question"
>

What would you like to teach with Paperer?

</SlidePopover>
````

Start the presentation:

```bash
# Start a development server.
pnpm dev
```

Advance through the slide to explore progressive reveals and popovers. Switch
between light and dark (i.e., the theme adapts).

## Customization

Paperer provides a public `CSS` API for easy customizations. Create a
`style.css` file in your presentation directory and override the desired `CSS`
custom properties.

For example:

```css
/* Customize the appearance of the presentation */
:root {
    --paperer-slide-font-size: 1.1rem;
    --paperer-slide-line-height: 1.4;
    --paperer-card-padding: 1rem;
    --paperer-content-gap: 0.5rem;
    --paperer-list-gap-1: 0.35em;
    --paperer-table-font-size: 0.85em;
}

/* Write your custom classes. */
:where(.slidev-layout) {
    /* ... */
}
```

Below you can find a summary of the most relevant `CSS` variables and their
default values.

| `CSS` Variable                 | Default   | Description                                  |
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

For the complete set of configuration properties and their defaults, see
[`styles/api.css`](styles/api.css).

The [`styles/utilities.css`](styles/utilities.css) file contains additional
utility classes for styling individual elements and layout areas. The theme also
supports [`UnoCSS`](https://unocss.dev/) utilities and adaptive color palettes.

## License

- The code in this repository is licensed under the [MIT
  license](https://opensource.org/license/MIT).
