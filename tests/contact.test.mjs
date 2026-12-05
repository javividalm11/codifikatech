import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContact } from '../lib/contact.ts';
const valid = {
  name: 'QA local',
  email: 'qa@example.com',
  message: 'Consulta de prueba para una integracion empresarial.',
  consent: 'yes',
};
test('accepts minimal valid contact and trims inputs', () => {
  const result = validateContact({ ...valid, name: '  QA local  ' });
  assert.equal(result.ok, true);
  assert.equal(result.data.name, 'QA local');
});
test('rejects invalid payload shapes', () => {
  for (const body of [null, [], 42, { ...valid, name: [] }, { ...valid, message: { text: 'x' } }])
    assert.equal(validateContact(body).ok, false);
});
test('requires consent and valid email', () => {
  for (const body of [
    { ...valid, consent: '' },
    { ...valid, email: 'not-email' },
    { ...valid, email: 'a@b.com\r\nBcc:test@example.com' },
  ])
    assert.equal(validateContact(body).ok, false);
});
test('enforces field length limits', () => {
  for (const body of [
    { ...valid, message: 'short' },
    { ...valid, message: 'x'.repeat(3001) },
    { ...valid, name: 'x'.repeat(101) },
    { ...valid, company: 'x'.repeat(121) },
  ])
    assert.equal(validateContact(body).ok, false);
});
