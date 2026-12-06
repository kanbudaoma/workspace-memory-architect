# workspace-memory-architect

> 只建一个空文件夹，剩下的交给“AI 总工”搭好：一套**按需加载、零上下文污染**的五层 AI 工作记忆与规则系统。

每次新开 AI 对话，都像在重新带一个“失忆实习生”？把所有规矩塞进全局提示词，结果对话一长就上下文污染、Skill 打架、多项目互相串台？

`workspace-memory-architect` 是一个可直接安装使用的 **Agent Skill**，能帮你在任意空文件夹里自动搭建起一套**「全局入口 - 项目入口 AGENTS.md - 索引总表 - 角色卡 - 场景卡 + 进度本」**的按需加载工作流。

## 核心特性

- **按需加载，零污染**：全局入口只放十几行的索引指路规则；未命中索引的临时杂活，一页多余规则和 Skill 都不会加载。
- **把黑盒变白盒**：每个场景卡显式绑定“指定 Skill / 工具”和“禁区文件”，避免多个 Skill 冲突打架。
- **规矩与进度分离**：`角色卡`（怎么干）、`场景卡`（干什么、不能碰什么）、`进度本`（做到哪）彻底解耦，改进度不会把规矩改烂。
- **跨工具通用**：自动识别并安全合并 `~/.dsh/AGENTS.md`、`~/.codex/AGENTS.md` 或 `~/.claude/CLAUDE.md`（写入前会先检查旧文件并征求权限，绝不盲目覆盖）。

## 目录结构

```text
skills/workspace-memory-architect/
├── SKILL.md                          # 核心执行指令
└── assets/                           # 标准化模板资产
    ├── global-agents-snippet.md      # 全局入口指路规则片段
    ├── index-table.md                # 索引总表模板
    ├── role-card.md                  # 通用角色卡模板
    ├── scene-card.md                 # 场景卡模板（含禁区与指定 Skill）
    ├── progress-log.md               # 进度本模板
    └── entry-agents.md               # 项目目录 3 行入口 AGENTS.md 模板
```

## 快速开始

### 1. 安装 Skill

- **方式 A（CLI 安装）**：如果你使用支持 `skills` CLI 的环境，可直接指向本仓库安装：
  ```bash
  npx skills add kanbudaoma/workspace-memory-architect
  ```
- **方式 B（手动安装）**：将 `skills/workspace-memory-architect/` 复制到你所用 AI 工具的 skills 目录（如 `.skills/` 或 `~/.claude/skills/`）。

### 2. 触发使用

新建一个空文件夹，将 AI 对话的工作目录指向它，然后说：

> “帮我用 `workspace-memory-architect` 在当前目录搭一套工作记忆系统。”

AI 总工会自动完成：
1. 确认你的 AI 工具全局规则路径并安全写入索引指路规则；
2. 生成 `memory/INDEX.md` 与通用角色卡模板；
3. 询问你的第一个高频工作场景，补齐场景卡、进度本与项目入口 `AGENTS.md`；
4. 给出**新会话三问验收清单**，验证通过即可正式投入使用。
