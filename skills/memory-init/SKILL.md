---
name: memory-init
description: 从零搭一套五层工作记忆骨架（全局须知 → 索引 → 场景卡/进度 → 角色卡），让以后每个会话只读当前场景需要的那几页，而不是把整库塞进上下文。用于全新机器或空目录首次搭建。已有库换机落地用 memory-migrate，新建单个场景用 memory-scene。触发词：建库、初始化记忆库、搭记忆体系、新建记忆索引库。
disable-model-invocation: true
---

# memory-init

只在用户明确说“建库 / 初始化”时运行。

## 动手前

1. 问清库根绝对路径，不设默认。
2. 读 `~/.dsh/AGENTS.md`，只追加不覆盖；已有「记忆索引库」节就跳过。
3. 要写当前工作目录以外的位置，先明确问用户。

## 步骤

1. 建目录与空文件：`<库根>\索引.md`、`错误记录.md`、`母版\`、`角色\`。
2. 放四份母版（源在兄弟 skill；六个 skill 一起拷，保持同级；库里已有母版不覆盖）：
   - `../memory-scene/assets/scene-card-template.md` → `母版\场景卡母版.md`
   - `../memory-role/assets/role-card-template.md` → `母版\角色卡母版.md`
   - `../memory-scene/assets/progress-template.md` → `母版\进度母版.md`
   - `../memory-scene/assets/doorbell-template.md` → `母版\门铃母版.md`
3. 填索引（场景表只留表头，不留示例行；角色表暂时空）：
   ```
   node "<skills根>\memory-check\scripts\kit.mjs" fill "<skills根>\memory-init\assets\index-template.md" --set 日期=<YYYY-MM-DD> --set 库根=<库根> --out "<库根>\索引.md"
   ```
4. 问用户语气与边界后建第一个角色：
   ```
   node "<skills根>\memory-check\scripts\kit.mjs" fill "<skills根>\memory-role\assets\role-card-template.md" --set 角色名=<角色名> --set 日期=<YYYY-MM-DD> --set 身份=<一句话身份> --set 语气规则=<规则> --set 默认做法=<专项动作> --set 能力边界=<不做什么> --out "<库根>\角色\<角色名>.md"
   ```
5. 把「记忆索引库」节追加进 `~/.dsh/AGENTS.md`：用 `skills/memory-init/assets/global-agents-snippet.md`，把 `{库根}` 换成实值；不写任何场景名。

`fill` 必填项缺失会报错并列出键名；`{{可选}}` 整行是可选，不给就不出现。

红线：全局须知不列场景；场景卡不写现况；角色卡不写项目与目录；路径一律绝对路径；母版不当实件用。

## 交棒

输出建好的目录树，告诉用户下一步：`memory-scene` 建第一个场景，`memory-wrapup` 收工更新进度。
