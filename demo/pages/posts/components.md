---
title: 内容组件示例
date: 2026-12-25
---

<script setup lang="ts">
const cardList = [
  { title: 'Lorem ipsum', link: '#卡片' },
  { title: 'Dolor sit amet', children: [{ title: 'Vidit suscipit', link: '#' }] },
]
</script>

## 卡片

<PureCard heading="Lorem ipsum" subheading="Lorem ipsum dolor sit amet." date="August 2021">

你甚至可以在这里包含一个**列表**：

- 第一项
- 第二项

</PureCard>

<PureCard as="a" href="#卡片" heading="可点击卡片" subheading="悬停查看边框和阴影" date="August 2021" />

## 折叠面板

<PureCollapse title="Lorem ipsum">

Lorem ipsum dolor sit amet, vidit suscipit at mei.

</PureCollapse>

<PureCollapse title="Lorem ipsum">

<template #before>

  <div style="margin-top: 0.5rem">你确定要看吗？</div>

</template>

<div>Lorem ipsum dolor sit amet, vidit suscipit at mei.</div>

</PureCollapse>

## 标签页

<PureTabs>

<PureTabItem label="恒星">

天狼星、织女星、参宿四

</PureTabItem>

<PureTabItem label="卫星">

木卫一、木卫二、木卫三

</PureTabItem>

</PureTabs>

## 侧边提示

<PureAside>不选择类型时默认是 'note'。😉</PureAside>

<PureAside type="tip">

侧边提示中也支持其他内容！😍

```js
// 例如，一段代码片段。
const a = 1
```

</PureAside>

<PureAside type="caution" title="你应该知道这个！">你的代码又出 bug 了吗？🤨</PureAside>

<PureAside type="danger">你是不是用 `rm -rf` 清理电脑了？😡</PureAside>

## 步骤

如何一键三连：

<PureSteps>

1. 点赞
2. 投币
3. 收藏

</PureSteps>

## 卡片列表

<PureCardList title="一个列表" :list="cardList" />

<PureCardList title="折叠列表" :list="cardList" collapse />

## 简单文本渲染

<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem">

<PureButton title="简单按钮" />
<PureButton as="a" href="#简单文本渲染" title="链接样式" variant="ahead" />
<PureButton as="div" title="返回" variant="back" />
<PureButton as="div" title="胶囊样式" variant="pill" />
<PureButton as="div" variant="pill"><i>斜体</i></PureButton>

</div>

<PureSpoiler>没人能找到我。</PureSpoiler> 但我在这里暴露了。

<PureFormattedDate date="2021-08-01" :date-time-options="{ month: 'short' }" />

<PureLabel title="你好" />

## 二维码

<PureQRCode content="https://www.byx2020.com/" class="max-w-44 rounded-lg border bg-muted p-3" />
