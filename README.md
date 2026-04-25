# Code Agent - AI 编程助手


## 🚀 快速开始

### 环境要求
- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
# 同时启动前端和 watch 模式
pnpm dev

# 只启动前端
pnpm --filter web dev

# 只编译 core 包（watch 模式）
pnpm --filter core dev
```

### 构建

```bash
pnpm build
```

### 测试

```bash
pnpm test
```

## 📦 项目结构

```
my-code-agent/
├── packages/
│   ├── core/       # 核心引擎（LLM、Agent、工具、记忆）
│   └── skills/     # 技能系统
├── apps/
│   └── web/        # React 前端界面
└── ...配置文件
```

## 📝 开发进度

- [x] Phase 0: 项目脚手架与 Monorepo 初始化
- [ ] Phase 1: LLM 客户端 + ReAct Agent 核心
- [ ] Phase 2: 原子工具实现
- [ ] Phase 3: 受控工具实现
- [ ] Phase 4: React UI 完整集成
- [ ] Phase 5: 整合测试与文档

## 📄 License

MIT
