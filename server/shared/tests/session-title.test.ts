import assert from 'node:assert/strict';
import test from 'node:test';

import { buildShortSessionTitle } from '@/shared/utils.js';

test('uses the first clause of a Chinese prompt', () => {
  assert.equal(
    buildShortSessionTitle('帮我重构登录模块，顺便加上单元测试和日志'),
    '帮我重构登录模块'
  );
});

test('truncates a long Chinese clause by characters', () => {
  const title = buildShortSessionTitle('请详细分析这个函数在并发场景下的所有潜在问题并给出完整的修改方案');
  assert.equal(Array.from(title).length, 24);
});

test('keeps an English title within six words', () => {
  assert.equal(
    buildShortSessionTitle('Please refactor the authentication middleware to use JWT tokens'),
    'Please refactor the authentication middleware to'
  );
});

test('drops fenced code and URLs before shortening', () => {
  assert.equal(
    buildShortSessionTitle('```ts\nconst x = 1;\n```\n解释一下这段代码的作用'),
    '解释一下这段代码的作用'
  );
  assert.equal(
    buildShortSessionTitle('看看 [`foo`](https://example.com/foo) 的实现'),
    '看看 foo 的实现'
  );
});

test('falls back to the whole text when the first clause is too terse', () => {
  assert.equal(
    buildShortSessionTitle('好，请帮我修复这个 bug'),
    '好，请帮我修复这个 bug'
  );
});

test('returns the fallback for blank or missing input', () => {
  assert.equal(buildShortSessionTitle('   \n '), 'Untitled Session');
  assert.equal(buildShortSessionTitle(null), 'Untitled Session');
  assert.equal(buildShortSessionTitle(undefined, '新会话'), '新会话');
});
