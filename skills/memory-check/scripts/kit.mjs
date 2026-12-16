// 记忆工具：体检与模板填充。零依赖，Node >= 18。
import fs from 'node:fs';
import path from 'node:path';

const [cmd, ...rest] = process.argv.slice(2);
const flags = { set: [], skills: [] };
const positional = [];
for (let i = 0; i < rest.length; i++) {
  const a = rest[i];
  if (a === '--set') flags.set.push(rest[++i]);
  else if (a === '--skills') flags.skills.push(rest[++i]);
  else if (a === '--json') flags.json = true;
  else if (a.startsWith('--')) flags[a.slice(2)] = rest[++i];
  else positional.push(a);
}

const exists = (f) => fs.existsSync(f);
const read = (f) => fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '');
const strip = (s) => s.replace(/（[^（）]*）/g, '').replace(/`/g, '').trim();
const links = (cell) => [...cell.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
const dirsIn = (cell) => links(cell).map((s) => s.replace(/[\\/]+$/, ''));
const home = process.env.USERPROFILE || process.env.HOME || '';
const BUILTIN = ['dsh-doc', 'dsh-upgrade-plugin', 'inspector-trace', 'official-plugins', 'office', 'office-docx', 'office-xlsx', 'office-pptx', 'ego-browser', 'human-in-the-loop-browser'];

function parseIndex(root) {
  const idxPath = path.join(root, '索引.md');
  if (!exists(idxPath)) return null;
  const scenes = [], roles = [];
  let table = null;
  for (const line of read(idxPath).split(/\r?\n/)) {
    if (/^\|\s*场景\s*\|/.test(line)) { table = 'scene'; continue; }
    if (/^\|\s*角色\s*\|/.test(line)) { table = 'role'; continue; }
    if (!line.startsWith('|')) { table = null; continue; }
    if (/^\|[\s-]+\|/.test(line)) continue;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (table === 'scene' && cells.length === 7) scenes.push(cells);
    else if (table === 'role' && cells.length === 3) roles.push(cells);
  }
  return { scenes, roles };
}

function findCards(root) {
  const found = [];
  const skip = new Set(['母版', '角色', 'out']);
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (!skip.has(e.name) && !e.name.startsWith('.')) walk(p); }
      else if (/^场景卡.*\.md$/.test(e.name)) found.push(p);
    }
  };
  walk(root);
  return found;
}

function locateScene(cells, cards) {
  const cardName = links(cells[2])[0] || strip(cells[2]);
  if (!cardName) return null;
  for (const d of [...dirsIn(cells[1])].reverse()) {
    const p = path.join(strip(d), cardName);
    if (exists(p)) return p;
  }
  return cards.find((p) => cells[1].includes(p)) || cards.find((p) => path.basename(p) === cardName) || null;
}

function check(root, opts) {
  const out = [];
  const add = (id, name, ok, detail) => out.push({ id, name, ok, detail });
  const idx = parseIndex(root);
  if (!idx) { add(0, '索引存在', false, path.join(root, '索引.md')); return out; }

  const gPath = opts.global || path.join(home, '.dsh', 'AGENTS.md');
  let gSec = '';
  if (exists(gPath)) {
    const m = read(gPath).match(/##\s*记忆索引库[\s\S]*?(?=\n##\s|$)/);
    gSec = m ? m[0] : '';
  }
  const leaked = idx.scenes.filter((c) => gSec.includes(c[0])).map((c) => c[0]);
  add(1, '全局不列场景', exists(gPath) && leaked.length === 0, exists(gPath) ? (leaked.length ? '全局出现场景名：' + leaked.join('、') : gPath) : '未找到全局 AGENTS.md：' + gPath);

  const cards = findCards(root);
  const located = idx.scenes.map((c) => locateScene(c, cards));
  const missing = cards.filter((p) => !located.includes(p));
  add(2, '索引完整', missing.length === 0, missing.length ? '未登记：' + missing.join('；') : `场景表 ${idx.scenes.length} 行 / 实际卡 ${cards.length} 份`);

  idx.scenes.forEach((c, i) => {
    const name = c[0];
    const cardPath = located[i];
    const dir = cardPath ? path.dirname(cardPath) : dirsIn(c[1]).map(strip)[0];
    const progressPath = dir ? path.join(dir, strip(c[3] || '进度.md')) : null;
    const doorPath = dir ? [path.join(dir, 'AGENTS.md'), path.join(dir, 'CLAUDE.md')].find(exists) : null;
    const cardText = cardPath ? read(cardPath) : '';
    add(3, `索引无幽灵·${name}`, !!cardPath && exists(progressPath), cardPath ? (exists(progressPath) ? dir : '缺进度：' + progressPath) : '找不到场景卡（索引位置：' + c[1] + '）');
    add(4, `场景卡不超线·${name}`, !!cardPath && fs.statSync(cardPath).size <= 8000, cardPath ? `${fs.statSync(cardPath).size} 字节（上限 8000）` : '无卡');
    add(5, `卡有现况指针·${name}`, cardText.includes('进度.md'), cardPath ? (cardText.includes('进度.md') ? '有' : '卡内没有指向 进度.md') : '无卡');
    add(6, `有进度文件·${name}`, exists(progressPath), progressPath || '无目录');
    add(7, `有门铃·${name}`, !!doorPath, doorPath || `缺 AGENTS.md / CLAUDE.md：${dir}`);
    if (exists(progressPath)) {
      const m = read(progressPath).match(/更新：\s*(\d{4})-(\d{2})-(\d{2})/);
      if (!m) add(8, `进度新鲜·${name}`, false, '顶部无更新日期');
      else {
        const days = Math.floor((Date.now() - new Date(`${m[1]}-${m[2]}-${m[3]}T00:00:00`).getTime()) / 86400000);
        add(8, `进度新鲜·${name}`, days <= 92, `更新于 ${m[1]}-${m[2]}-${m[3]}（${days} 天前）`);
      }
    } else add(8, `进度新鲜·${name}`, false, '无进度文件');
  });

  const skillsDirs = [...(opts.skills.length ? opts.skills : [path.join(home, '.dsh', 'skills')])];
  for (const c of idx.scenes) {
    const spec = c[5].replace(/`/g, '').trim();
    if (spec === '—' || spec === '-' || spec === '') continue;
    const names = links(c[5]);
    if (names.length === 0) names.push(...spec.split(/[、,，/]/).map((s) => s.trim()).filter((s) => s && !/不用|—/.test(s)));
    const unique = [...new Set(names)];
    const extra = unique.filter((n) => !BUILTIN.includes(n));
    const bad = extra.filter((n) => !skillsDirs.some((d) => exists(path.join(d, n, 'SKILL.md'))));
    add(12, `指定技能有效·${c[0]}`, bad.length === 0, bad.length ? '未安装：' + bad.join('、') : unique.join('、'));
  }

  for (const [roleName, fileCell, used] of idx.roles) {
    const rp = path.join(root, strip(fileCell));
    if (!exists(rp)) {
      add(9, `角色卡干净·${roleName}`, false, '文件不存在');
      add(10, `角色卡不超线·${roleName}`, false, '文件不存在');
      add(11, `角色有人用·${roleName}`, false, '无文件');
      continue;
    }
    const rt = read(rp);
    const hasDrive = /[A-Za-z]:\\/.test(rt);
    add(9, `角色卡干净·${roleName}`, !hasDrive, hasDrive ? '含盘符路径' : '无盘符路径');
    add(10, `角色卡不超线·${roleName}`, Buffer.byteLength(rt) <= 3000, `${Buffer.byteLength(rt)} 字节（上限 3000）`);
    add(11, `角色有人用·${roleName}`, used !== '—' && used !== '', used);
  }
  return out;
}

function fill(text, sets) {
  const map = Object.fromEntries(sets.map((kv) => {
    const i = kv.indexOf('=');
    return [kv.slice(0, i), kv.slice(i + 1)];
  }));
  const src = text.replace(/\r\n/g, '\n');
  const required = [...new Set([...src.matchAll(/(?<!\{)\{([^{}\r\n]+)\}(?!\})/g)].map((m) => m[1]))];
  const missing = required.filter((k) => !(k in map));
  if (missing.length) return { error: '未填必填项：' + missing.join(' ') };
  const lines = [];
  for (const line of src.split('\n')) {
    const opt = [...line.matchAll(/\{\{([^{}\r\n]+)\}\}/g)].map((m) => m[1]);
    if (opt.some((k) => !(k in map))) continue;
    let l = line;
    for (const k of opt) l = l.replaceAll('{{' + k + '}}', map[k]);
    for (const [k, v] of Object.entries(map)) l = l.replaceAll('{' + k + '}', v);
    lines.push(l);
  }
  return { text: lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n' };
}

if (cmd === 'check') {
  const root = positional[0];
  if (!root) { console.error('缺少 <库根>'); process.exit(2); }
  const res = check(path.resolve(root), flags);
  if (flags.json) console.log(JSON.stringify(res, null, 2));
  else {
    for (const r of res) console.log(`${r.ok ? '✓' : '✗'} ${r.name} — ${r.detail}`);
    console.log(`\n共 ${res.length} 项，问题 ${res.filter((r) => !r.ok).length} 项`);
  }
  process.exit(res.every((r) => r.ok) ? 0 : 1);
} else if (cmd === 'fill') {
  const file = positional[0];
  if (!file) { console.error('缺少 <模板文件>'); process.exit(2); }
  const res = fill(read(file), flags.set);
  if (res.error) { console.error(res.error); process.exit(1); }
  if (flags.out) { fs.mkdirSync(path.dirname(flags.out), { recursive: true }); fs.writeFileSync(flags.out, res.text); console.log('已写入 ' + flags.out); }
  else process.stdout.write(res.text);
} else {
  console.error('用法：kit.mjs check <库根> [--skills 目录]... [--global AGENTS.md] [--json] | fill <模板> --set 键=值 ... [--out 文件]');
  process.exit(2);
}
