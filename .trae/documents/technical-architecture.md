## 1. 架构设计

```mermaid
graph TD
    A["前端 React + TypeScript"] --> B["工具选择模块"]
    A --> C["输入表单模块"]
    A --> D["流式输出模块"]
    A --> E["本地存储模块"]
    A --> F["AI生成服务 (模拟)"]
```

## 2. 技术说明

- 前端：React@18 + TypeScript + Vite
- 样式：TailwindCSS@3
- 状态管理：Zustand
- 图标：lucide-react
- 后端：无（纯前端模拟AI生成）
- 数据存储：localStorage（历史记录）

## 3. 路由定义

| 路由 | 用途 |
|-----|------|
| / | 首页（主应用界面） |

## 4. 数据模型

### 4.1 工具类型定义

```typescript
type ToolType = 'writing' | 'translation' | 'summary' | 'creative' | 'code';

interface ToolConfig {
  id: ToolType;
  name: string;
  description: string;
  icon: string;
  placeholder: string;
}
```

### 4.2 生成记录

```typescript
interface GenerationRecord {
  id: string;
  toolType: ToolType;
  input: string;
  output: string;
  timestamp: number;
}
```

## 5. 核心模块说明

### 5.1 AI生成模块
- 使用 setTimeout 模拟流式输出效果
- 每种工具类型有预设的响应模板
- 支持打字机动画效果

### 5.2 状态管理
- 当前选中工具类型
- 输入文本内容
- 生成状态（生成中/完成/空闲）
- 输出文本内容
- 历史记录列表
