# workspace-memory-architect

> 只建一个空文件夹，剩下的交给 AI 搭好：一套**按需加载、零上下文污染**的 AI 工作记忆与规则系统。

[English README](./README.md)

每次新开 AI 对话，都像在重新带一个"失忆实习生"？把所有规矩塞进全局提示词，结果对话一长就上下文污染、Skill 打架、多项目互相串台？

这个仓库提供两套 skill，解决同一个问题，按你的用法挑一套：

| | 精简版（英文，3 个 skill） | 完整版（中文，6 个 skill） |
|---|---|---|
| 适合 | 快速上手，目录结构简单 | 长期维护，场景多、要定期体检和换机 |
| 目录结构 | 集中式 `memory/{INDEX,roles,scenes,progress}` | 分布式：索引在库根，卡片在各场景目录根 |
| 覆盖 | 建库 / 访谈建档 / 收工 | 建库 / 建档 / 建角色 / 收工 / 体检 / 换机 |
| 与场景目录的关系 | 卡片集中放 `memory/` | 卡片跟着场景目录走，AI 一进门就被门铃提醒 |

两套互不依赖，可以只装一套，也可以都装上（skill 名不冲突，不会互相触发）。

---

## 精简版：`workspace-init` / `workspace-interview` / `workspace-wrapup`

兼容 Claude Code、Codex、Cursor、Copilot 及任何 `SKILL.md` 兼容的 agent。

1. **`workspace-init`**（人工触发）— 在空文件夹中搭建五层工作记忆骨架（全局入口 → 项目入口 `AGENTS.md` → 索引总表 `INDEX.md` → 角色卡 → 场景卡与进度本）。
2. **`workspace-interview`**（人工触发）— 新建项目场景前，让 AI 先反问你 5 个关键问题，把模糊想法逼成清晰的场景卡、禁区清单与验收标准。
3. **`workspace-wrapup`**（收尾触发）— 每次干完活准备结束对话前，自检是否触碰禁区，并把本次改动与下一步写进进度本，换电脑或新开窗口都能无缝续接。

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

日常三步流：

1. **初始化骨架**：新建空目录后，输入 `/workspace-init`（或让 AI 用 `workspace-init` 初始化当前目录）。
2. **开新项目前访谈立规矩**：输入 `/workspace-interview`，回答 5 个简短问题，自动生成场景卡、进度本和 3 行项目入口 `AGENTS.md`。
3. **结束前自动归档**：对话收尾时运行 `workspace-wrapup`，更新进度本，保证下次直接接着干。

---

## 完整版：`memory-*` 六个 skill（中文）

在精简版的三步之外，补了三件长期维护才会痛的事：**角色怎么培养**、**体系会不会悄悄失效**、**换电脑怎么落地**。

| skill | 管什么 | 何时调 |
|---|---|---|
| `memory-init` | 从零搭骨架：建目录、放母版、写空索引、建第一个角色、追加全局须知 | **只能用户明确喊** |
| `memory-scene` | 给新场景建档：先问五个问题锁定范围/禁区/验收，再生成场景卡 + 进度 + 门铃 + 索引行 | 用户说"建场景" |
| `memory-role` | 建或改角色卡（我是谁 / 语气 / 默认做法 / 能力边界，≤3000 字节） | 用户说"建角色" |
| `memory-wrapup` | 收工更新进度：定位场景 → 越界自检 → **只改 `进度.md`** → 三行汇报 | 用户说"收工" |
| `memory-check` | 体检 12 条，输出问题表（只读，不改） | 用户说"体检" |
| `memory-migrate` | 换机七步清单 + 四个常见失败 | **只能用户明确喊** |

```text
skills/
├── memory-init/
│   ├── SKILL.md
│   └── assets/
│       ├── index-template.md
│       ├── global-agents-snippet.md
│       ├── scene-card-template.md
│       ├── role-card-template.md
│       ├── progress-template.md
│       └── doorbell-template.md
├── memory-scene/
│   ├── SKILL.md
│   └── assets/            # 与上面三份卡片母版同源
├── memory-role/
│   ├── SKILL.md
│   └── assets/role-card-template.md
├── memory-wrapup/SKILL.md
├── memory-check/SKILL.md
└── memory-migrate/SKILL.md
```

### 完整版的目录结构

跟精简版最大的不同：**卡片不集中放，跟着场景目录走**。

```text
<库根>/
├── 索引.md                 # 唯一有权登记场景清单的地方
├── 错误记录.md             # 踩过的坑，跨场景通用
├── 母版/                   # 四份模板，新建卡片时套
├── 角色/                   # 跨场景复用的工作方式
└── <各场景专区目录>/

<某个场景目录>/
├── AGENTS.md               # 三行"门铃"：提醒 AI 先读索引
├── 场景卡·xxx.md           # 范围 / 禁区 / 流程 / 怎么验对（受保护）
└── 进度.md                 # 停在哪、下一步（不保护，收工就改）
```

**为什么卡片跟着场景走**：AI 的项目根判定是「含 `.git` 的最近祖先，否则当前工作目录」，它只会自动读沿途的 `AGENTS.md`。把门铃放在场景目录根，AI 一进门就被指向索引；卡片集中放在别处的话，进场景目录时没有任何触发点。

### 三层铁律

- **全局须知不列场景清单**——它必然过期。全局只说"开工前先读索引"。
- **场景卡不写现况**——写了就变成天天要改的活文件，保护规则立刻失效。现况只在 `进度.md`。
- **角色卡不写项目细节**——出现任何目录名或客户名，这个角色就绑死在一个场景上，无法复用。

### 为什么建库和换机禁止自动调用

`memory-init` 和 `memory-migrate` 都会**在库外动文件**：改全局 `AGENTS.md`、批量替换路径、拷整个目录。
这类操作不该由 AI 自己判断"该做了"就做，必须用户明确喊。
其余四个只在库内改文件，且各自都有明确的"只改哪个文件"约束，模型自己判断时机是安全的。

---

## 安装

### 方式一：npx（精简版）

```bash
npx skills add kanbudaoma/workspace-memory-architect
```

### 方式二：手动拷（两套都适用）

把 `skills/` 下你要的那几个文件夹复制到所用 AI 工具的 skills 目录：

| 工具 | 目录 |
|---|---|
| DSH | `~/.dsh/skills/` |
| Claude Code | `~/.claude/skills/` |
| 项目内（只对该项目生效） | `<项目根>/.dsh/skills/` 或 `<项目根>/.agents/skills/` |

skill 目录只认一层：`<skills根>/<name>/SKILL.md`，**不支持嵌套**。拷进去的目录名要跟 `SKILL.md` 里 frontmatter 的 `name` 一致。

### 验证装上了

新开一个会话，问一句"你有哪些 memory 相关的技能"，或者直接说触发词（如"体检"），看 AI 是否调出对应流程。

---

## 两套能不能一起装

能。skill 名不重叠（`workspace-*` vs `memory-*`），触发词也不重叠。
但**别对同一个工作区同时用两套**——它们对"卡片放哪"的假设不同，混用会让 AI 一会儿去 `memory/scenes/` 找，一会儿去场景目录根找。

选一套，用到底。

---

## 开源协议

[MIT](./LICENSE)
