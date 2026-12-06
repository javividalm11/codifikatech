import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import '../scripts/register-ts.mjs';
const {
  products,
  productCategories,
  productPath,
  productCategoryHref,
  productImage,
  productBrand,
  findProductPage,
  findProductRedirect,
  legacyProductRedirects,
} = await import('../lib/products.ts');
const { corporateNavigation } = await import('../lib/navigation.ts');
const { isContactSolution, contactSolutions } = await import('../lib/commercial-topics.ts');
const { siteSearchDocuments, searchSite } = await import('../lib/site-search.ts');
test('product destinations and legacy category aliases resolve, while invalid paths fail closed', () => {
  assert.equal(productCategories.length, 7);
  assert.equal(products.length, 15);
  const hrefs = products.map(productPath);
  assert.equal(new Set(hrefs).size, products.length);
  for (const product of products) {
    assert.equal(findProductPage([product.category, product.slug]).product, product);
    assert.ok(product.benefits.length >= 3 && product.licenses.length >= 2);
    assert.ok(siteSearchDocuments.some((item) => item.href === productPath(product)));
    assert.ok(existsSync(`public${productImage(product)}`));
    const brand = productBrand(product);
    if (product.brand) assert.ok(brand && existsSync(`public/images/partners/${brand.slug}.webp`));
    if (!product.source) assert.equal(product.evaluation, true);
  }
  assert.equal(findProductPage(['crm', 'sesame']), null);
  assert.equal(findProductPage(['crm', 'renova', 'extra']), null);
  assert.equal(findProductPage(['unknown']), null);
  assert.equal(findProductPage([]), null);
  for (const category of productCategories) {
    assert.equal(findProductPage([category.slug]).category, category);
    assert.equal(productCategoryHref(category), `/productos#${category.slug}`);
  }
  assert.equal(new Set(products.map(productImage)).size, products.length);
});
test('unified navigation preserves product destinations and AI platforms without duplicates', () => {
  assert.equal(corporateNavigation.products.label, 'Productos');
  const groups = corporateNavigation.products.groups;
  const productGroups = groups.filter((group) => group.id.startsWith('product-'));
  assert.deepEqual(
    productGroups.map((item) => item.href),
    productCategories.map(productCategoryHref),
  );
  assert.deepEqual(
    productGroups.flatMap((item) => item.items.map((product) => product.href)),
    products.map(productPath),
  );
  const ai = groups.find((group) => group.id === 'inteligencia-artificial');
  assert.equal(ai.href, '/soluciones/inteligencia-artificial');
  assert.deepEqual(
    ai.items.map((item) => item.href),
    ['/partners/harmony', '/partners/claude'],
  );
  const menuHrefs = groups.flatMap((group) => group.items.map((item) => item.href));
  assert.equal(new Set(menuHrefs).size, menuHrefs.length);
  assert.equal(corporateNavigation.solutions, undefined);
  assert.equal(corporateNavigation.partners.href, '/partners');
  assert.ok(
    searchSite('identidad con datos').some(
      (item) => item.href === '/productos/scraping/identidad-con-datos',
    ),
  );
  assert.ok(searchSite('paneles').some((item) => item.href === '/productos/energia/paneles'));
  assert.ok(siteSearchDocuments.some((item) => item.href === '/productos#crm'));
  assert.ok(!siteSearchDocuments.some((item) => /^\/productos\/[^/#]+$/.test(item.href)));
  assert.equal(products.find((item) => item.slug === 'infraestructura').brand, undefined);
  assert.equal(products.find((item) => item.slug === 'drones').brand, undefined);
  for (const product of products) assert.ok(isContactSolution(product.name));
  assert.equal(new Set(contactSolutions).size, contactSolutions.length);
  assert.equal(isContactSolution(''), true);
  assert.equal(isContactSolution('<script>unknown</script>'), false);
});

test('Drones is the fourth Mundo físico product and legacy destinations retain their context', async () => {
  const physical = corporateNavigation.products.groups.find(
    (group) => group.id === 'product-mundo-fisico',
  );
  assert.deepEqual(
    physical.items.map((item) => item.name),
    ['Cámaras Verkada', 'Detección de objetos', 'Comportamiento humano', 'Drones'],
  );
  assert.equal(physical.items.at(-1).href, '/productos/mundo-fisico/drones');
  assert.ok(!corporateNavigation.products.groups.some((group) => group.name === 'Drones'));
  assert.equal(findProductRedirect(['drones']), '/productos#mundo-fisico');
  assert.equal(
    findProductRedirect(['drones', 'combate']),
    '/productos/mundo-fisico/drones#combate',
  );
  assert.equal(
    findProductRedirect(['drones', 'diversion']),
    '/productos/mundo-fisico/drones#diversion',
  );
  assert.equal(findProductRedirect(['drones', 'unknown']), undefined);
  assert.equal(findProductRedirect(['drones', 'combate', 'extra']), undefined);
  for (const alias of legacyProductRedirects) assert.ok(alias.href.startsWith('/productos'));
  assert.equal(searchSite('drones')[0].href, '/productos/mundo-fisico/drones');
  assert.ok(searchSite('combate').some((item) => item.href === '/productos/mundo-fisico/drones'));
  assert.ok(searchSite('diversion').some((item) => item.href === '/productos/mundo-fisico/drones'));
  assert.ok(!siteSearchDocuments.some((item) => item.href.startsWith('/productos/drones')));
  const { droneApplications } = await import('../lib/drone-applications.ts');
  assert.deepEqual(
    droneApplications.map((item) => item.slug),
    ['combate', 'diversion'],
  );
  for (const item of droneApplications) {
    assert.ok(isContactSolution(item.name));
    assert.ok(existsSync(`public${productImage(item)}`));
    assert.equal(item.brand, undefined);
    assert.equal(item.evaluation, true);
    assert.equal(item.benefits.length, 3);
    assert.equal(item.licenses.length, 2);
  }
});
