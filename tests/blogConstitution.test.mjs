import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const SRC_ROOT = path.resolve(process.cwd(), 'src');
const MAX_LINES = 500;

function collectSourceFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (/\.(astro|ts|tsx|css)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const sourceFiles = collectSourceFiles(SRC_ROOT);

test('所有源码文件均严格小于 500 行', () => {
  const offenders = [];
  for (const file of sourceFiles) {
    const lineCount = fs.readFileSync(file, 'utf8').split(/\r?\n/).length;
    if (lineCount >= MAX_LINES) {
      offenders.push(`${path.relative(process.cwd(), file)} (${lineCount}L)`);
    }
  }
  assert.deepEqual(offenders, []);
});

test('禁止出现序号步骤注释（1/2/3 或 第一步/Step 1）', () => {
  const stepCommentPattern = /\/\/\s*(?:[1-9][.、)]|第[一二三四五六七八九十]+步|step\s*[1-9])/i;
  const offenders = [];
  for (const file of sourceFiles) {
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, index) => {
      if (stepCommentPattern.test(line)) {
        offenders.push(`${path.relative(process.cwd(), file)}:${index + 1}`);
      }
    });
  }
  assert.deepEqual(offenders, []);
});

test('禁止在界面源码中使用原始 Emoji 字符', () => {
  const emojiPattern = /\p{Extended_Pictographic}/u;
  const offenders = [];
  for (const file of sourceFiles) {
    const content = fs.readFileSync(file, 'utf8');
    if (emojiPattern.test(content)) {
      offenders.push(path.relative(process.cwd(), file));
    }
  }
  assert.deepEqual(offenders, []);
});

test('禁止使用 #000000 纯黑与 #7c3aed 霓虹紫', () => {
  const bannedHexPattern = /#(?:000000|7c3aed)\b/i;
  const offenders = [];
  for (const file of sourceFiles) {
    const content = fs.readFileSync(file, 'utf8');
    if (bannedHexPattern.test(content)) {
      offenders.push(path.relative(process.cwd(), file));
    }
  }
  assert.deepEqual(offenders, []);
});

test('核心组件与板块目录均完成模板与样式拆分', () => {
  const roots = ['src/components', 'src/sections'];
  const offenders = [];

  for (const root of roots) {
    const absRoot = path.resolve(process.cwd(), root);
    for (const entry of fs.readdirSync(absRoot, { withFileTypes: true })) {
      if (!entry.isDirectory()) {
        offenders.push(`${root}/${entry.name} 应拆分至独立目录`);
        continue;
      }
      const dirPath = path.join(absRoot, entry.name);
      const files = fs.readdirSync(dirPath);
      const hasTemplate = files.some((f) => f === 'index.astro' || f === 'index.tsx');
      const hasStyles = files.includes('styles.css');
      if (!hasTemplate || !hasStyles) {
        offenders.push(`${root}/${entry.name} 缺少模板或独立 styles.css`);
      }
    }
  }

  assert.deepEqual(offenders, []);
});
