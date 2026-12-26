// The banner starts below the fixed nav only while both use one height.
// Run: node --test tests/nav-offset.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const css = readFileSync(new URL('../css/components.css', import.meta.url), 'utf8');
const rule = (selector) => css.match(new RegExp(`^\\${selector} \\{([^}]*)\\}`, 'm'))[1];

test('the top banner is offset by the height of the fixed nav', () => {
    assert.match(rule('.site-nav'), /\sheight: var\(--nav-height\);/);
    assert.match(rule('.top-banner'), /\smargin-top: var\(--nav-height\);/);
});
