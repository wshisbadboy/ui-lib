# wshisbadboy-ui-lib

[![npm version](https://img.shields.io/npm/v/wshisbadboy-ui-lib?color=3b82f6)](https://www.npmjs.com/package/wshisbadboy-ui-lib)
[![license](https://img.shields.io/npm/l/wshisbadboy-ui-lib)](./LICENSE)

轻量级 Vue 3 组件库，包含 Button、Alert、Message、Collapse 等常用组件。

📖 [在线文档与演示](https://wshisbadboy.github.io/UI-vitepress/)

## 安装

```bash
npm install wshisbadboy-ui-lib
# 或
pnpm add wshisbadboy-ui-lib
# 或
yarn add wshisbadboy-ui-lib
```

## 快速上手

### 全局注册

```js
import { createApp } from 'vue'
import UI from 'wshisbadboy-ui-lib'


const app = createApp(App)
app.use(UI)
```

### 按需引入

```js
import { Button, Alert } from 'wshisbadboy-ui-lib'

```

### 在模板中使用

```html
<template>
  <MyButton variant="primary">点击我</MyButton>
  <MyAlert type="success" title="成功" description="操作已完成" />
  <MyCollapse>
    <MyCollapseItem title="面板标题" name="1">面板内容</MyCollapseItem>
  </MyCollapse>
</template>
```

## 组件

| 组件 | 说明 |
|------|------|
| **Button** | 支持 primary / secondary / outline / text 四种变体，small / medium / large 三种尺寸，禁用与加载状态，图标按钮 |
| **Alert** | 支持 info / success / warning / error 四种类型，可关闭，支持自定义标题、描述和图标插槽 |
| **Message** | 命令式 API 的全局消息通知，支持 `.success()` / `.error()` / `.info()` / `.warning()` 静态方法，支持纯文本和 VNode 渲染，可自定义显示时长 |
| **Collapse** | 支持多面板同时展开或手风琴模式，可通过 v-model 双向绑定，支持禁用指定面板和自定义标题 |

## API 概览

### Button

```html
<MyButton variant="primary" size="medium" :loading="false" :disabled="false">
  按钮文字
</MyButton>
```

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| variant | `'primary' \| 'secondary' \| 'outline' \| 'text'` | `'primary'` | 变体 |
| size | `'small' \| 'medium' \| 'large'` | `'medium'` | 尺寸 |
| disabled | `boolean` | `false` | 是否禁用 |
| loading | `boolean` | `false` | 加载状态 |

### Alert

```html
<MyAlert type="success" title="成功" description="操作已完成" />
```

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'` | 提示类型 |
| title | `string` | `''` | 标题 |
| description | `string` | `''` | 描述 |
| closable | `boolean` | `true` | 是否可关闭 |
| showIcon | `boolean` | `true` | 是否显示图标 |

### Message

```js
import { Message } from 'wshisbadboy-ui-lib'

Message.success('操作成功')
Message.error('操作失败')
Message.info('提示信息', 5000)      // 显示 5 秒
Message.warning('警告', 0)          // 不自动消失

// VNode 渲染
import { h } from 'vue'
Message.success(() => h('span', [
  '已删除 ', h('strong', '3'), ' 个文件'
]))
```

### Collapse

```html
<MyCollapse v-model="activeNames" :accordion="true">
  <MyCollapseItem title="标题一" name="1">内容一</MyCollapseItem>
  <MyCollapseItem title="标题二" name="2">内容二</MyCollapseItem>
</MyCollapse>
```

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `Array<string \| number>` | `[]` | 展开面板 |
| accordion | `boolean` | `false` | 手风琴模式 |

## 许可

MIT
