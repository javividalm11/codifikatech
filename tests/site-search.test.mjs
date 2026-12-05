import test from 'node:test';
import assert from 'node:assert/strict';
import '../scripts/register-ts.mjs';
const { searchSite, siteSearchDocuments } = await import('../lib/site-search.ts');

test('site search ranks names, handles accents and combines meaningful terms', () => {
  assert.equal(searchSite('  PÁGINAS WEB  ')[0].href, '/servicios/paginas-web');
  assert.equal(searchSite('Claude')[0].href, '/partners/claude');
  assert.equal(searchSite('marketplace')[0].href, '/iniciar-sesion');
  assert.equal(searchSite('JDM')[0].href, '/casos-de-exito#jdm-international');
  assert.equal(searchSite('casos de éxito')[0].href, '/casos-de-exito');
  assert.equal(searchSite('pdf')[0].href, '/casos-de-exito#portafolio');
  assert.match(searchSite('iniciar sesión')[0].title, /Marketplace/);
  assert.ok(
    searchSite('integración de APIs').some((result) => result.href === '/servicios/integraciones'),
  );
  assert.ok(
    searchSite('CRM')
      .slice(0, 3)
      .some((result) => result.href === '/partners/bitrix24'),
  );
  assert.ok(
    searchSite('tiendas en línea').some((result) => result.href === '/servicios/e-commerce'),
  );
});
test('site search supports related terminology and small typos without short-token fuzzy matches', () => {
  assert.equal(searchSite('RR. HH.')[0].href, '/partners/sesame');
  assert.equal(searchSite('RR. HH.')[0].match, 'related');
  assert.equal(searchSite('software personalizado')[0].href, '/servicios/software-a-medida');
  assert.equal(searchSite('facetc')[0].href, '/partners/facetec');
  assert.equal(searchSite('biomteria')[0].match, 'similar');
  assert.ok(searchSite('IA').some((result) => result.href === '/partners/claude'));
  assert.deepEqual(searchSite('qz'), []);
});
test('site search has a bounded public index and no private destinations or duplicate URLs', () => {
  const paths = siteSearchDocuments.map((document) => document.href);
  assert.equal(paths.length, new Set(paths).size);
  assert.ok(paths.length > 30 && paths.length < 100);
  for (const href of paths) {
    assert.match(href, /^\/(?!\/)/);
    assert.doesNotMatch(
      href,
      /^\/(?:api|cuenta|registro|clientes|\.data)(?:\/|$)|marketing\.codifika/,
    );
  }
  assert.ok(searchSite('').length > 0);
  assert.ok(searchSite('software').length <= 8);
  assert.deepEqual(searchSite('qwertyuiopzz'), []);
  assert.deepEqual(searchSite('de la'), []);
  assert.deepEqual(searchSite('!!!'), []);
  assert.deepEqual(searchSite('<script>alert(1)</script>'), []);
  assert.deepEqual(searchSite('z'.repeat(50000)), []);
});
