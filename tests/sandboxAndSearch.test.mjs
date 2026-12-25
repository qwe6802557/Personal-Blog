import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

test('核心作品 MDX 均配置有效链接与至少 4 张画廊截图', () => {
  const projectDir = path.resolve(process.cwd(), 'src/content/projects');
  const files = fs.readdirSync(projectDir).filter((f) => f.endsWith('.mdx')).sort();
  assert.deepEqual(files, [
    '01-fur-admin.mdx',
    '02-ai-chat-project.mdx',
    '03-cloud-notes-software.mdx'
  ]);

  for (const file of files) {
    const raw = fs.readFileSync(path.join(projectDir, file), 'utf8');
    const srcMatches = raw.match(/src:\s*'\/images\/projects\/[^']+\.webp'/g) ?? [];
    assert.ok(srcMatches.length >= 4, `${file} 截图数量不足 4 张`);
    assert.match(raw, /repoUrl:\s*'https:\/\/github\.com\/qwe6802557\//);
    assert.match(raw, /liveUrl:\s*'(\/demos\/|https:\/\/)/);
  }
});

test('站内所有作品画廊 WebP 图片与首屏视频素材真实落盘', () => {
  const projectDir = path.resolve(process.cwd(), 'src/content/projects');
  const files = fs.readdirSync(projectDir).filter((f) => f.endsWith('.mdx'));

  for (const file of files) {
    const raw = fs.readFileSync(path.join(projectDir, file), 'utf8');
    const matches = [...raw.matchAll(/src:\s*'(\/images\/[^']+)'/g)];
    for (const match of matches) {
      const target = path.resolve(process.cwd(), 'public', match[1].slice(1));
      assert.ok(fs.existsSync(target), `缺失作品截图文件: ${match[1]}`);
      assert.ok(fs.statSync(target).size > 4096, `作品截图体积异常偏小: ${match[1]}`);
    }
  }

  const webmPath = path.resolve(process.cwd(), 'public/media/hero-ambient.webm');
  const mp4Path = path.resolve(process.cwd(), 'public/media/hero-ambient.mp4');
  const posterPath = path.resolve(process.cwd(), 'public/media/hero-poster.webp');
  assert.ok(fs.existsSync(webmPath) && fs.statSync(webmPath).size < 1_500_000);
  assert.ok(fs.existsSync(mp4Path) && fs.statSync(mp4Path).size < 1_500_000);
  assert.ok(fs.existsSync(posterPath) && fs.statSync(posterPath).size > 2048);

  const heroBadges = [
    'public/images/hero/badge-manufacturing.webp',
    'public/images/hero/badge-coding-agent.webp',
    'public/images/hero/badge-cloud-notes.webp'
  ];
  for (const rel of heroBadges) {
    const abs = path.resolve(process.cwd(), rel);
    assert.ok(fs.existsSync(abs) && fs.statSync(abs).size > 2048, `缺失首屏语义徽标图: ${rel}`);
  }
});

test('博客文章集合与 fur-admin 沙盒三角色配置完整', () => {
  const blogDir = path.resolve(process.cwd(), 'src/content/blog');
  const blogFiles = fs.readdirSync(blogDir).filter((f) => f.endsWith('.mdx'));
  assert.ok(blogFiles.length >= 4, '至少应包含 4 篇原创工程文章');

  const mockDataRaw = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/FurAdminSandbox/mockData.ts'),
    'utf8'
  );
  assert.match(mockDataRaw, /boss:/);
  assert.match(mockDataRaw, /staff:/);
  assert.match(mockDataRaw, /merchant:/);
  assert.match(mockDataRaw, /WORKSHOP_LOAD_DATA/);
  assert.match(mockDataRaw, /MATERIAL_SHARE_DATA/);
});
