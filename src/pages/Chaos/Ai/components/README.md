# AI Helper 组件化结构说明

## 📁 文件结构

```
components/
├── index.tsx                 # 主入口文件，组装所有子组件
├── types.ts                  # 类型定义文件
├── ServiceSelector.tsx       # 步骤1：服务选择组件
├── ServiceDetails.tsx        # 服务详情展示组件
├── DrillHistory.tsx          # 创建历史记录组件
├── FaultList.tsx             # 步骤2：故障列表组件
├── CustomFaultForm.tsx       # 自定义故障表单组件
├── ConfirmationView.tsx      # 步骤3：确认视图组件
├── TaskDetailDialog.tsx      # 任务详情弹窗组件
└── README.md                 # 组件说明文档
```

## 🎯 组件职责划分

### 1. **index.tsx** - 主容器组件
- **职责**: 状态管理、业务逻辑协调、组件组装
- **功能**:
  - 管理所有状态（服务信息、故障列表、历史记录等）
  - 处理业务逻辑（加载服务、分析代码、创建任务等）
  - 组装子组件并传递 props

### 2. **types.ts** - 类型定义
- **职责**: 统一管理所有 TypeScript 类型定义
- **包含类型**:
  - `ServiceInfo`: 服务信息
  - `FaultType`: 故障类型
  - `DrillTask`: 钻取任务
  - `FaultTemplate`: 故障模板
  - `Step`: 步骤类型

### 3. **ServiceSelector.tsx** - 服务选择组件
- **职责**: 步骤1 - 服务选择界面
- **功能**:
  - 提供服务选择下拉框
  - 查询按钮触发服务信息加载
- **Props**:
  - `serviceInput`: 当前输入的服务名
  - `onServiceInputChange`: 服务输入变化回调
  - `onLoadServiceInfo`: 加载服务信息回调
  - `services`: 服务列表数据

### 4. **ServiceDetails.tsx** - 服务详情组件
- **职责**: 展示已加载的服务详细信息
- **功能**:
  - 显示服务的基本信息（名称、命名空间、集群）
  - 显示代码仓库链接
  - 处理 Wiki 文档缺失时的创建流程
  - 触发代码分析
- **Props**:
  - `serviceInfo`: 服务信息对象
  - `wikiRepoInput`: Wiki 仓库 URL 输入
  - `isCreatingWiki`: Wiki 创建中状态
  - `isAnalyzing`: 代码分析中状态
  - 各种回调函数

### 5. **DrillHistory.tsx** - 历史记录组件
- **职责**: 显示服务的历史钻取任务
- **功能**:
  - 展示历史任务列表
  - 支持展开/折叠查看更多
  - 点击任务查看详情
- **Props**:
  - `drillHistory`: 历史任务列表
  - `expandHistory`: 是否展开全部
  - `onToggleExpand`: 切换展开状态回调
  - `onTaskClick`: 任务点击回调

### 6. **FaultList.tsx** - 故障列表组件
- **职责**: 步骤2 - 显示和管理故障类型列表
- **功能**:
  - 展示所有故障类型
  - 支持选择/取消选择故障
  - 显示已选中的故障数量
  - 提供创建标签输入
  - 手动添加模式切换
- **Props**:
  - `faultTypes`: 故障类型列表
  - `expandAllFaults`: 是否展开全部
  - `creationLabel`: 创建标签
  - `showManualAdd`: 是否显示手动添加
  - 各种回调函数

### 7. **CustomFaultForm.tsx** - 自定义故障表单
- **职责**: 提供自定义故障类型的添加功能
- **功能**:
  - 展示故障模板列表
  - 提供故障描述输入框
  - 支持从模板快速填充
  - 添加自定义故障到列表
- **Props**:
  - `customFaultInput`: 自定义故障输入内容
  - `expandAllFaults`: 是否展开所有模板
  - `faultTemplates`: 故障模板列表
  - 各种回调函数

### 8. **ConfirmationView.tsx** - 确认视图组件
- **职责**: 步骤3 - 显示创建前的确认信息
- **功能**:
  - 展示目标服务信息
  - 列出所有选中的故障类型
  - 提供返回修改和确认创建按钮
- **Props**:
  - `serviceInfo`: 服务信息
  - `selectedFaults`: 选中的故障列表
  - `onReturn`: 返回修改回调
  - `onConfirm`: 确认创建回调

### 9. **TaskDetailDialog.tsx** - 任务详情弹窗
- **职责**: 以弹窗形式显示任务的详细信息
- **功能**:
  - 展示任务基本信息（编号、ID、状态、创建时间）
  - 显示任务中包含的所有故障
  - 显示每个故障的执行状态
- **Props**:
  - `visible`: 是否显示弹窗
  - `task`: 任务详情数据
  - `onClose`: 关闭弹窗回调

## 🔄 数据流

```
index.tsx (状态管理)
    ↓ props
子组件 (展示层)
    ↓ callbacks
index.tsx (业务逻辑处理)
    ↓ setState
子组件 (重新渲染)
```

## 📝 使用方式

```tsx
// 在父组件中直接引入使用
import AIHelperContent from './components';

function ParentComponent() {
  return <AIHelperContent />;
}
```

## 🎨 样式说明

所有组件共享同一个样式文件 `../index.css`，保持统一的视觉风格。

## 🔧 扩展指南

### 添加新的故障类型
在 `index.tsx` 的 `faultTemplates` 数组中添加新模板：

```tsx
{
  id: 'new-fault',
  name: 'New Fault Type',
  template: 'Your template description with {placeholders}',
}
```

### 添加新的业务逻辑
在 `index.tsx` 中添加新的处理函数，然后通过 props 传递给相应的子组件。

### 修改 UI 展示
直接修改对应的子组件文件，不影响其他组件。

## ✅ 组件化的优势

1. **职责清晰**: 每个组件只负责特定的功能
2. **易于维护**: 修改某个组件不影响其他组件
3. **可复用性**: 子组件可以在其他地方复用
4. **易于测试**: 每个组件可以独立测试
5. **团队协作**: 不同开发者可以并行开发不同组件
6. **代码可读性**: 文件更小，逻辑更清晰

## 📚 下一步开发建议

1. **添加单元测试**: 为每个组件编写测试用例
2. **性能优化**: 使用 `React.memo` 优化不必要的重渲染
3. **错误处理**: 添加错误边界（Error Boundary）
4. **国际化**: 提取所有文本到语言包
5. **API 集成**: 将模拟数据替换为真实 API 调用
6. **状态管理**: 考虑引入 Redux 或 Zustand 管理复杂状态
