<template>
  <div class="playground-layout">
    <aside class="sidebar">
      <div class="sidebar__logo">My UI</div>
      <nav class="sidebar__nav">
        <div class="sidebar__group">
          <span class="sidebar__group-label">基础组件</span>
          <button
            v-for="item in components"
            :key="item.key"
            :class="['sidebar__link', { active: activeComponent === item.key }]"
            @click="activeComponent = item.key"
          >
            {{ item.label }}
          </button>
        </div>
      </nav>
      <div class="sidebar__footer">
        <button class="theme-toggle" @click="toggle" :title="isDark ? '切换亮色模式' : '切换暗色模式'">
          <svg v-if="!isDark" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
          </svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5" />
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
          </svg>
        </button>
      </div>
    </aside>
    <main class="content">
      <section v-if="!activeComponent" class="content__empty">
        <h2>请从左侧选择一个组件查看示例</h2>
      </section>

      <!-- ==================== Button ==================== -->
      <section v-if="activeComponent === 'button'" class="demo-section">
        <h1>Button 按钮</h1>
        <p class="intro">常用的操作按钮。</p>

        <DemoBlock title="基础用法" desc="使用 variant 属性定义按钮样式类型。">
          <div class="demo-row">
            <MyButton variant="primary">主要按钮</MyButton>
            <MyButton variant="secondary">次要按钮</MyButton>
            <MyButton variant="outline">线框按钮</MyButton>
            <MyButton variant="text">文字按钮</MyButton>
          </div>
          <template #code>
&lt;MyButton variant="primary"&gt;主要按钮&lt;/MyButton&gt;
&lt;MyButton variant="secondary"&gt;次要按钮&lt;/MyButton&gt;
&lt;MyButton variant="outline"&gt;线框按钮&lt;/MyButton&gt;
&lt;MyButton variant="text"&gt;文字按钮&lt;/MyButton&gt;</template>
        </DemoBlock>

        <DemoBlock title="不同尺寸" desc="size 属性提供 small / medium / large 三种尺寸。">
          <div class="demo-row">
            <MyButton size="small">小</MyButton>
            <MyButton size="medium">中</MyButton>
            <MyButton size="large">大</MyButton>
          </div>
          <template #code>
&lt;MyButton size="small"&gt;小&lt;/MyButton&gt;
&lt;MyButton size="medium"&gt;中&lt;/MyButton&gt;
&lt;MyButton size="large"&gt;大&lt;/MyButton&gt;</template>
        </DemoBlock>

        <DemoBlock title="禁用 / 加载状态" desc="disabled 禁用按钮；loading 显示加载动画并自动禁用点击。">
          <div class="demo-row">
            <MyButton disabled>禁用按钮</MyButton>
            <MyButton :loading="true">加载中</MyButton>
          </div>
          <template #code>
&lt;MyButton disabled&gt;禁用按钮&lt;/MyButton&gt;
&lt;MyButton :loading="true"&gt;加载中&lt;/MyButton&gt;</template>
        </DemoBlock>

        <DemoBlock title="带图标" desc="通过 #icon 插槽在文字前放置图标。">
          <div class="demo-row">
            <MyButton icon="§" variant="primary">
              <template #icon><span>§</span></template>
              搜索
            </MyButton>
            <MyButton icon="§" variant="outline">
              <template #icon><span>§</span></template>
              删除
            </MyButton>
          </div>
          <template #code>
&lt;MyButton variant="primary"&gt;
  &lt;template #icon&gt;
    &lt;span&gt;§&lt;/span&gt;
  &lt;/template&gt;
  搜索
&lt;/MyButton&gt;

&lt;MyButton variant="outline"&gt;
  &lt;template #icon&gt;
    &lt;span&gt;§&lt;/span&gt;
  &lt;/template&gt;
  删除
&lt;/MyButton&gt;</template>
        </DemoBlock>

        <DemoBlock title="纯图标" desc="不传入默认插槽内容时，自动识别为 icon-only 等宽按钮。">
          <div class="demo-row">
            <MyButton variant="outline">§</MyButton>
            <MyButton variant="text">§</MyButton>
          </div>
          <template #code>
&lt;MyButton variant="outline"&gt;§&lt;/MyButton&gt;
&lt;MyButton variant="text"&gt;§&lt;/MyButton&gt;</template>
        </DemoBlock>

        <h2>API</h2>
        <h3>Attributes</h3>
        <table class="api-table">
          <thead><tr><th>属性</th><th>说明</th><th>类型</th><th>可选值</th><th>默认值</th></tr></thead>
          <tbody>
            <tr><td>variant</td><td>按钮类型</td><td>String</td><td>primary / secondary / outline / text</td><td>primary</td></tr>
            <tr><td>size</td><td>按钮尺寸</td><td>String</td><td>small / medium / large</td><td>medium</td></tr>
            <tr><td>disabled</td><td>是否禁用</td><td>Boolean</td><td>—</td><td>false</td></tr>
            <tr><td>loading</td><td>是否加载中</td><td>Boolean</td><td>—</td><td>false</td></tr>
            <tr><td>nativeType</td><td>原生 type 属性</td><td>String</td><td>button / submit / reset</td><td>button</td></tr>
            <tr><td>icon</td><td>默认图标（未使用插槽时的回退）</td><td>String</td><td>—</td><td>''</td></tr>
          </tbody>
        </table>
        <h3>Slots</h3>
        <table class="api-table">
          <thead><tr><th>插槽名</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td>default</td><td>按钮文字内容</td></tr>
            <tr><td>icon</td><td>图标区域</td></tr>
          </tbody>
        </table>
        <h3>Events</h3>
        <table class="api-table">
          <thead><tr><th>事件名</th><th>说明</th><th>回调参数</th></tr></thead>
          <tbody>
            <tr><td>click</td><td>点击按钮时触发</td><td>原生事件对象 (e)</td></tr>
          </tbody>
        </table>
      </section>

      <!-- ==================== Collapse ==================== -->
      <section v-if="activeComponent === 'collapse'" class="demo-section">
        <h1>Collapse 折叠面板</h1>
        <p class="intro">通过折叠面板收纳内容区域。</p>

        <DemoBlock title="基础用法" desc="同时展开多个面板，每个面板之间互不影响。">
          <MyCollapse v-model="collapseActive1">
            <MyCollapseItem title="一致 Consistency" name="1">
              <p>与现实生活一致：与现实生活的流程、逻辑保持一致，遵循用户习惯的语言和概念。</p>
            </MyCollapseItem>
            <MyCollapseItem title="反馈 Feedback" name="2">
              <p>通过界面样式和交互动效让用户清晰的感知自己的操作。</p>
            </MyCollapseItem>
            <MyCollapseItem title="效率 Efficiency" name="3">
              <p>界面简单直白，让用户快速识别而非回忆，减少用户记忆负担。</p>
            </MyCollapseItem>
          </MyCollapse>
          <template #code>
&lt;MyCollapse v-model="activeNames"&gt;
  &lt;MyCollapseItem title="一致 Consistency" name="1"&gt;
    &lt;p&gt;与现实生活一致…&lt;/p&gt;
  &lt;/MyCollapseItem&gt;
  &lt;MyCollapseItem title="反馈 Feedback" name="2"&gt;
    &lt;p&gt;通过界面样式和交互动效…&lt;/p&gt;
  &lt;/MyCollapseItem&gt;
  &lt;MyCollapseItem title="效率 Efficiency" name="3"&gt;
    &lt;p&gt;界面简单直白…&lt;/p&gt;
  &lt;/MyCollapseItem&gt;
&lt;/MyCollapse&gt;</template>
        </DemoBlock>

        <DemoBlock title="手风琴模式" desc="设置 accordion 属性后，同时只能展开一个面板。">
          <MyCollapse v-model="collapseActive2" accordion>
            <MyCollapseItem title="第一项" name="a">
              <p>手风琴模式下，同一时间只能展开一个面板。</p>
            </MyCollapseItem>
            <MyCollapseItem title="第二项" name="b">
              <p>展开当前项会自动收起之前打开的面板。</p>
            </MyCollapseItem>
            <MyCollapseItem title="第三项" name="c">
              <p>适用场景：FAQ、步骤说明等需要逐步展开的内容。</p>
            </MyCollapseItem>
          </MyCollapse>
          <template #code>
&lt;MyCollapse v-model="activeName" accordion&gt;
  &lt;MyCollapseItem title="第一项" name="a"&gt;
    &lt;p&gt;手风琴模式下…&lt;/p&gt;
  &lt;/MyCollapseItem&gt;
  &lt;MyCollapseItem title="第二项" name="b"&gt;
    &lt;p&gt;展开当前项…&lt;/p&gt;
  &lt;/MyCollapseItem&gt;
  &lt;MyCollapseItem title="第三项" name="c"&gt;
    &lt;p&gt;适用场景…&lt;/p&gt;
  &lt;/MyCollapseItem&gt;
&lt;/MyCollapse&gt;</template>
        </DemoBlock>

        <DemoBlock title="禁用项" desc="设置 disabled 属性使某个面板不可展开。">
          <MyCollapse v-model="collapseActive3">
            <MyCollapseItem title="可展开" name="x">
              <p>正常展开的内容。</p>
            </MyCollapseItem>
            <MyCollapseItem title="禁用项" name="y" disabled>
              <p>此项内容不可见，因为该项被禁用了。</p>
            </MyCollapseItem>
            <MyCollapseItem title="也可展开" name="z">
              <p>另一段可展开的内容。</p>
            </MyCollapseItem>
          </MyCollapse>
          <template #code>
&lt;MyCollapse v-model="activeNames"&gt;
  &lt;MyCollapseItem title="可展开" name="x"&gt;
    &lt;p&gt;正常展开的内容&lt;/p&gt;
  &lt;/MyCollapseItem&gt;
  &lt;MyCollapseItem title="禁用项" name="y" disabled&gt;
    &lt;p&gt;此项内容不可见&lt;/p&gt;
  &lt;/MyCollapseItem&gt;
  &lt;MyCollapseItem title="也可展开" name="z"&gt;
    &lt;p&gt;另一段可展开的内容&lt;/p&gt;
  &lt;/MyCollapseItem&gt;
&lt;/MyCollapse&gt;</template>
        </DemoBlock>

        <DemoBlock title="自定义标题" desc="通过 title 插槽自定义面板标题样式。">
          <MyCollapse v-model="collapseActive4">
            <MyCollapseItem name="custom">
              <template #title>
                <span style="color: #3b82f6; font-weight: 600">自定义标题样式</span>
              </template>
              <p>通过 title 插槽可以完全自定义标题区域的内容。</p>
            </MyCollapseItem>
          </MyCollapse>
          <template #code>
&lt;MyCollapse v-model="activeNames"&gt;
  &lt;MyCollapseItem name="custom"&gt;
    &lt;template #title&gt;
      &lt;span style="color: #3b82f6; font-weight: 600"&gt;
        自定义标题样式
      &lt;/span&gt;
    &lt;/template&gt;
    &lt;p&gt;通过 title 插槽可自定义标题&lt;/p&gt;
  &lt;/MyCollapseItem&gt;
&lt;/MyCollapse&gt;</template>
        </DemoBlock>

        <h2>API</h2>

        <h3>Collapse Attributes</h3>
        <table class="api-table">
          <thead><tr><th>属性</th><th>说明</th><th>类型</th><th>可选值</th><th>默认值</th></tr></thead>
          <tbody>
            <tr><td>modelValue</td><td>当前激活的面板 name 数组</td><td>Array</td><td>—</td><td>[]</td></tr>
            <tr><td>accordion</td><td>是否手风琴模式</td><td>Boolean</td><td>—</td><td>false</td></tr>
          </tbody>
        </table>
        <h3>Collapse Events</h3>
        <table class="api-table">
          <thead><tr><th>事件名</th><th>说明</th><th>回调参数</th></tr></thead>
          <tbody>
            <tr><td>update:modelValue</td><td>当前激活面板变化时触发</td><td>activeNames: Array</td></tr>
          </tbody>
        </table>

        <h3>CollapseItem Attributes</h3>
        <table class="api-table">
          <thead><tr><th>属性</th><th>说明</th><th>类型</th><th>可选值</th><th>默认值</th></tr></thead>
          <tbody>
            <tr><td>name</td><td>唯一标识（必填）</td><td>String / Number</td><td>—</td><td>—</td></tr>
            <tr><td>title</td><td>面板标题</td><td>String</td><td>—</td><td>''</td></tr>
            <tr><td>disabled</td><td>是否禁用</td><td>Boolean</td><td>—</td><td>false</td></tr>
          </tbody>
        </table>
        <h3>CollapseItem Slots</h3>
        <table class="api-table">
          <thead><tr><th>插槽名</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td>default</td><td>面板展开后的内容</td></tr>
            <tr><td>title</td><td>自定义标题区域</td></tr>
          </tbody>
        </table>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import MyButton from '../src/components/Button/Button.vue'
import MyCollapse from '../src/components/Collapse/Collapse.vue'
import MyCollapseItem from '../src/components/Collapse/CollapseItem.vue'
import DemoBlock from './DemoBlock.vue'
import { useTheme } from './useTheme.js'

const { isDark, toggle } = useTheme()

const activeComponent = ref('button')

const components = [
  { key: 'button', label: 'Button 按钮' },
  { key: 'collapse', label: 'Collapse 折叠面板' },
]

const collapseActive1 = ref([])
const collapseActive2 = ref([])
const collapseActive3 = ref([])
const collapseActive4 = ref([])
</script>

<style>
/* ========== Theme Variables ========== */
:root {
  --my-bg: #ffffff;
  --my-bg-soft: #f9fafb;
  --my-bg-muted: #f3f4f6;
  --my-bg-page: #f5f5f5;

  --my-border: #e5e7eb;
  --my-border-light: #f3f4f6;

  --my-text: #1f2937;
  --my-text-soft: #4b5563;
  --my-text-muted: #9ca3af;

  --my-primary: #3b82f6;
  --my-primary-hover: #2563eb;
  --my-primary-active: #1d4ed8;
  --my-primary-light: #eff6ff;
  --my-primary-lighter: #dbeafe;

  --my-sidebar-bg: #ffffff;
  --my-sidebar-text: #4b5563;
  --my-sidebar-hover-bg: #f3f4f6;
  --my-sidebar-active-bg: #eff6ff;
  --my-sidebar-active-text: #3b82f6;

  --my-code-bg: #1e293b;
  --my-code-text: #e2e8f0;

  --my-btn-secondary-bg: #f3f4f6;
  --my-btn-secondary-border: #d1d5db;
  --my-btn-secondary-hover: #e5e7eb;
  --my-btn-secondary-active: #d1d5db;
  --my-btn-text-hover: #f3f4f6;
  --my-btn-text-active: #e5e7eb;
}

html[data-theme='dark'] {
  --my-bg: #1a1a2e;
  --my-bg-soft: #21213a;
  --my-bg-muted: #2a2a45;
  --my-bg-page: #12121f;

  --my-border: #32325a;
  --my-border-light: #28284a;

  --my-text: #e2e8f0;
  --my-text-soft: #a0aec0;
  --my-text-muted: #718096;

  --my-primary: #60a5fa;
  --my-primary-hover: #3b82f6;
  --my-primary-active: #2563eb;
  --my-primary-light: #1a3355;
  --my-primary-lighter: #162d4a;

  --my-sidebar-bg: #14142a;
  --my-sidebar-text: #a0aec0;
  --my-sidebar-hover-bg: #242450;
  --my-sidebar-active-bg: #1a3355;
  --my-sidebar-active-text: #60a5fa;

  --my-code-bg: #0f0f23;
  --my-code-text: #c9d1d9;

  --my-btn-secondary-bg: #2a2a45;
  --my-btn-secondary-border: #32325a;
  --my-btn-secondary-hover: #32325a;
  --my-btn-secondary-active: #3c3c60;
  --my-btn-text-hover: #2a2a45;
  --my-btn-text-active: #32325a;
}
</style>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--my-bg-page);
  color: var(--my-text);
  -webkit-font-smoothing: antialiased;
}

.playground-layout {
  display: flex;
  min-height: 100vh;
}

/* ---------- Sidebar ---------- */
.sidebar {
  width: 240px;
  background: var(--my-sidebar-bg);
  border-right: 1px solid var(--my-border);
  flex-shrink: 0;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.sidebar__logo {
  padding: 20px 24px;
  font-size: 18px;
  font-weight: 700;
  color: var(--my-primary);
  border-bottom: 1px solid var(--my-border-light);
}

.sidebar__nav {
  padding: 12px 0;
  flex: 1;
}

.sidebar__group {
  padding: 0 12px;
}

.sidebar__group-label {
  display: block;
  padding: 8px 12px 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--my-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.sidebar__link {
  display: block;
  width: 100%;
  padding: 8px 12px;
  border: none;
  background: transparent;
  font-size: 14px;
  color: var(--my-sidebar-text);
  text-align: left;
  cursor: pointer;
  border-radius: 6px;
  transition: background-color 0.15s, color 0.15s;
  font-family: inherit;
  margin-bottom: 2px;
}
.sidebar__link:hover {
  background-color: var(--my-sidebar-hover-bg);
  color: var(--my-text);
}
.sidebar__link.active {
  background-color: var(--my-sidebar-active-bg);
  color: var(--my-sidebar-active-text);
  font-weight: 500;
}

/* ---------- Theme toggle ---------- */
.sidebar__footer {
  padding: 12px;
  border-top: 1px solid var(--my-border-light);
}

.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--my-border);
  border-radius: 8px;
  background: var(--my-bg);
  color: var(--my-text-soft);
  cursor: pointer;
  transition: color 0.15s, background-color 0.15s;
}
.theme-toggle:hover {
  color: var(--my-primary);
  background: var(--my-primary-light);
}

/* ---------- Content ---------- */
.content {
  flex: 1;
  margin-left: 240px;
  padding: 40px 48px;
  max-width: 920px;
}

.content__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: var(--my-text-muted);
}

/* ---------- Demo section ---------- */
.demo-section h1 {
  font-size: 24px;
  margin-bottom: 8px;
}

.demo-section .intro {
  font-size: 14px;
  color: var(--my-text-soft);
  margin-bottom: 32px;
}

.demo-section h2 {
  font-size: 18px;
  font-weight: 600;
  color: var(--my-text);
  margin-top: 48px;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--my-border-light);
}

.demo-section h3 {
  font-size: 15px;
  font-weight: 600;
  color: var(--my-text);
  margin-top: 32px;
  margin-bottom: 10px;
}

.demo-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}

/* ---------- API table ---------- */
.api-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 8px;
  margin-bottom: 28px;
  font-size: 14px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid var(--my-border);
}

.api-table th {
  text-align: left;
  padding: 10px 14px;
  background: var(--my-bg-soft);
  color: var(--my-text);
  font-weight: 600;
  font-size: 13px;
  border-bottom: 1px solid var(--my-border);
  white-space: nowrap;
}

.api-table td {
  padding: 10px 14px;
  border-bottom: 1px solid var(--my-border-light);
  color: var(--my-text-soft);
  font-size: 13px;
}

.api-table tbody tr:nth-child(even) td {
  background: var(--my-bg-soft);
}

.api-table tbody tr:hover td {
  background: var(--my-primary-light);
}

.api-table td:first-child {
  font-family: Menlo, Monaco, 'Courier New', monospace;
  font-size: 13px;
  color: var(--my-primary);
  font-weight: 500;
}
</style>
