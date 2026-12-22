---
title: Markdown
---

## Custom Containers

::: info
This is an info box.
:::

::: tip
This is a tip.
:::

::: warning
This is a warning.
:::

::: danger
This is a dangerous warning.
:::

::: details
This is a details block.
:::

## Colored Diffs in Code Blocks

<!-- eslint-skip -->

```js
export default {
  data () {
    return {
      msg: 'Removed' // [!code --]
      msg: 'Added' // [!code ++]
    }
  }
}
```

## Interactive Vue Demo

Valaxy 1.7.0 mounts a registered Vue component from a fenced `demo` block with reset and source controls. The Pure theme styles the generated `.va-demo` container to match the site palette.

```demo
DemoCounter
```
