# workspace-memory-architect

> 只建一个空文件夹，剩下的交给 AI 搭好：一套**按需加载、零上下文污染**的五层 AI 工作记忆与规则系统。

[English README](./README.md)

每次新开 AI 对话，都像在重新带一个“失忆实习生”？把所有规矩塞进全局提示词，结果对话一长就上下文污染、Skill 打架、多项目互相串台？

`workspace-memory-architect` v2.0 将工作流拆成了 **3 个轻量、各司其职的 Agent Skill**，兼容 Claude Code、Codex、Cursor、Copilot 等主流工具：

1. **`workspace-init`**（人工触发）— 在空文件夹中搭建五层工作记忆骨架（全局入口 - 项目入口 `AGENTS.md` - 索引总表 `INDEX.md` - 角色卡 - 场景卡与进度本）。
2. **`workspace-interview`**（人工触发）— 新建项目场景前，让 AI 先反问你 5 个关键问题，把模糊想法逼成清晰的场景卡、禁区清单与验收标准。
3. **`workspace-wrapup`**（收尾触发）— 每次干完活准备结束对话前，自检是否触碰禁区，并把本次改动与下一步写进进度本，换电脑或新开窗口都能无缝续接。

## 目录结构

```text
skills/
├── workspace-init/
│   ├── SKILL.md
│   └── assets/
│       ├── entry-agents.md
│       ├── global-agents-snippet.md
│       ├── index-table.md
│       ├── progress-log.md
│       ├── role-card.md
│       └── scene-card.md
├── workspace-interview/
│   └── SKILL.md
└── workspace-wrapup/
    └── SKILL.md
```

## 快速开始

### 1. 安装 Skill

```bash
npx skills add kanbudaoma/workspace-memory-architect
```

或将 `skills/` 下的三个文件夹复制到你所用 AI 工具的 skills 目录（如 `.skills/` 或 `~/.claude/skills/`）。

### 2. 日常三步流

1. **初始化骨架**：新建空目录后，输入 `/workspace-init`（或让 AI 用 `workspace-init` 初始化当前目录）。
2. **开新项目前访谈立规矩**：输入 `/workspace-interview`，回答 5 个简短问题，自动生成场景卡、进度本和 3 行项目入口 `AGENTS.md`。
3. **结束前自动归档**：对话收尾时运行 `workspace-wrapup`，更新进度本，保证下次直接接着干。

## 开源协议

[MIT](./LICENSE)
