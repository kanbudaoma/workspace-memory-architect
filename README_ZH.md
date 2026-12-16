# workspace-memory-architect

> 只建一个空文件夹，剩下的交给 AI 搭好：一套**按需加载、零上下文污染**的 AI 工作记忆与规则系统。
>
> 当前版本：**v3.0.0**（2026-12-16）· 更新记录见 [CHANGELOG.md](./CHANGELOG.md)

[English README](./README.md)
![运行逻辑图](./docs/flow.png)

每次新开 AI 对话，都像在重新带一个“失忆实习生”？把所有规矩塞进全局提示词，结果对话一长就上下文污染、Skill 打架、多项目互相串台？

这个仓库现在只保留**一套规则**：`memory-*` 六个 skill。

> **2026-12-16 · v3.0.0 融合说明**：仓库原先同时挂着英文精简版 `workspace-init` / `workspace-interview` / `workspace-wrapup`，与中文完整版 `memory-*` 是同一套做法的早期变种、规则有分歧。v3 起只保留一套口径——以完整版 `memory-*` 为准，把精简版里值得留的细节并进来，精简版整体归档到 `archive/en-lite-skills/` 作为历史参考，不再安装、不再维护。本版同时带来自动化工具 `kit.mjs`（体检 + 填模板）、单一来源模板、给 AI 下指令的填写清单 `docs/prompt-guide.md` 和运行逻辑图 `docs/flow.*`。
> 不要同时装两套：它们在“卡片放在哪”（集中式 `memory/scenes/` vs 分散在各场景目录根）上假设不同，混用会让 AI 找错地方。
>
> **从 v2 升级**：旧版装的是 `workspace-*` 三个 skill，先卸载/删掉它们，再装 `memory-*` 六个 skill；`memory-init` 不覆盖库里已有文档。详见 [CHANGELOG.md](./CHANGELOG.md)。

---

## 六个 skill

| skill | 管什么 | 何时调 |
|---|---|---|
| `memory-init` | 从零搭骨架：建目录、放母版、写空索引、建第一个角色、追加全局须知 | **只能用户明确喊** |
| `memory-scene` | 给新场景建档：先问五个问题锁定范围/禁区/验收，再生成场景卡 + 进度 + 门铃 + 索引行 | 用户说“建场景” |
| `memory-role` | 建或改角色卡（我是谁 / 语气 / 默认做法 / 能力边界，≤3000 字节） | 用户说“建角色” |
| `memory-wrapup` | 收工更新进度：定位场景 → 越界自检 → **只改 `进度.md`** → 三行汇报 | 用户说“收工” |
| `memory-check` | 体检 12 条，输出问题表（只读，不改） | 用户说“体检” |
| `memory-migrate` | 换机七步清单 + 四个常见失败 | **只能用户明确喊** |

```text
skills/
├── memory-init/
│   ├── SKILL.md
│   └── assets/
│       ├── index-template.md
│       └── global-agents-snippet.md
├── memory-scene/
│   ├── SKILL.md
│   └── assets/            # 场景卡 / 进度 / 门铃模板（唯一一份）
├── memory-role/
│   ├── SKILL.md
│   └── assets/role-card-template.md
├── memory-wrapup/SKILL.md
├── memory-check/
│   ├── SKILL.md
│   └── scripts/kit.mjs    # 体检 + 自动填模板，零依赖
├── memory-migrate/SKILL.md
docs/
├── prompt-guide.md        # 怎么给 AI 下指令（填写清单）
├── flow.html              # 运行逻辑图（可编辑源）
└── flow.png               # 运行逻辑图（首屏预览用）
CHANGELOG.md               # 版本更新记录
archive/
└── en-lite-skills/        # 旧英文精简版三件套，仅存档，别装
```

模板不再四处复制：场景卡、进度、角色卡、门铃各只存一份在 `skills/` 里。新建卡片用脚本填，不手抄：

```
node <skills根>\memory-check\scripts\kit.mjs fill <模板> --set 键=值 ... --out <文件>
node <skills根>\memory-check\scripts\kit.mjs check <库根>
```

缺必填项脚本直接报错；查出的问题在 `memory-check` 里逐条列出。下指令用的填写清单见 `docs/prompt-guide.md`。

### 目录结构

```text
<库根>/
├── 索引.md                 # 唯一有权登记场景清单的地方
├── 错误记录.md             # 踩过的坑，跨场景通用
├── 母版/                   # 四份模板，新建卡片时套
├── 角色/                   # 跨场景复用的工作方式
└── <各场景专区目录>/

<某个场景目录>/
├── AGENTS.md               # 三行“门铃”：提醒 AI 先读索引
├── 场景卡·xxx.md           # 范围 / 禁区 / 流程 / 怎么验对（受保护）
└── 进度.md                 # 停在哪、下一步（不保护，收工就改）
```

**为什么卡片跟着场景走**：AI 的项目根判定是「含 `.git` 的最近祖先，否则当前工作目录」，它只会自动读沿途的 `AGENTS.md`。把门铃放在场景目录根，AI 一进门就被指向索引；卡片集中放在别处的话，进场景目录时没有任何触发点。

### 三层铁律

- **全局须知不列场景清单**——它必然过期。全局只说“开工前先读索引”。
- **场景卡不写现况**——写了就变成天天要改的活文件，保护规则立刻失效。现况只在 `进度.md`。
- **角色卡不写项目细节**——出现任何目录名或客户名，这个角色就绑死在一个场景上，无法复用。

### 为什么建库和换机禁止自动调用

`memory-init` 和 `memory-migrate` 都会**在库外动文件**：改全局 `AGENTS.md`、批量替换路径、拷整个目录。
这类操作不该由 AI 自己判断“该做了”就做，必须用户明确喊。
其余四个只在库内改文件，且各自都有明确的“只改哪个文件”约束，模型自己判断时机是安全的。

---

## 安装

### 方式一：npx

```bash
npx skills add kanbudaoma/workspace-memory-architect
```

### 方式二：手动拷

把 `skills/` 下的六个 `memory-*` 文件夹复制到所用 AI 工具的 skills 目录：

| 工具 | 目录 |
|---|---|
| DSH | `~/.dsh/skills/` |
| Claude Code | `~/.claude/skills/` |
| 项目内（只对该项目生效） | `<项目根>/.dsh/skills/` 或 `<项目根>/.agents/skills/` |

skill 目录只认一层：`<skills根>/<name>/SKILL.md`，**不支持嵌套**。拷进去的目录名要跟 `SKILL.md` 里 frontmatter 的 `name` 一致。

### 验证装上了

新开一个会话，问一句“你有哪些 memory 相关的技能”，或者直接说触发词（如“体检”），看 AI 是否调出对应流程。

---

## 开源协议

[MIT](./LICENSE)
