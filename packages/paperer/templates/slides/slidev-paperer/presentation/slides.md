---
theme: paperer
title: Example `paperer` Slide
title-template: "%s"
comark: true
selectable: true
theme-config:
    footer-logo: /logo.svg
    footer-logo-alt: Paperer
    footer-email: you@example.com
layout: base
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
