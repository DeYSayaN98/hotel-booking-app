import test from 'node:test';
import assert from 'node:assert/strict';
import { can, fullAccess, grantMap, setPermission } from './permissions.js';

test('owner-style full access allows everything that exists', () => {
  const role = { permissions: fullAccess() };
  assert.ok(can(role, 'menu', 'delete') && can(role, 'roles', 'update') && can(role, 'overview', 'read'));
  assert.equal(can(role, 'overview', 'delete'), false); // overview has no delete action
});

test('missing role or module means no access', () => {
  assert.equal(can(undefined, 'menu', 'read'), false);
  assert.equal(can({ permissions: {} }, 'menu', 'read'), false);
});

test('granting create/update/delete also grants read', () => {
  const p = setPermission({}, 'menu', 'delete', true);
  assert.deepEqual(p.menu, { delete: true, read: true });
});

test('removing read removes every other permission for that area', () => {
  let p = grantMap({ menu: ['read', 'create', 'update', 'delete'] });
  p = setPermission(p, 'menu', 'read', false);
  assert.deepEqual(p.menu, { read: false, create: false, update: false, delete: false });
});

test('removing one action keeps the others', () => {
  const p = setPermission(grantMap({ gallery: ['read', 'create', 'update'] }), 'gallery', 'update', false);
  assert.equal(can({ permissions: p }, 'gallery', 'create'), true);
  assert.equal(can({ permissions: p }, 'gallery', 'update'), false);
});
