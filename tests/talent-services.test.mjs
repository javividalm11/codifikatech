import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import '../scripts/register-ts.mjs';
const { services, partners, offeringPath } = await import('../lib/content.ts');
const { corporateNavigation } = await import('../lib/navigation.ts');
const { filterOfferings } = await import('../lib/catalog.ts');
const { searchSite } = await import('../lib/site-search.ts');
const { serviceNavigationImages } = await import('../lib/navigation-images.ts');
const { serviceImages } = await import('../lib/service-images.ts');
const { isContactSolution } = await import('../lib/commercial-topics.ts');
const { validateContact } = await import('../lib/contact.ts');
const { getTalentService } = await import('../lib/talent-services.ts');

test('human resources navigation covers Staffing and Hunting once without moving existing services', () => {
  const groups = corporateNavigation.services.groups;
  assert.equal(groups.length, 4);
  const hr = groups.find((group) => group.id === 'recursos-humanos');
  assert.deepEqual(
    hr.items.map((item) => item.href),
    ['/servicios/staffing', '/servicios/hunting'],
  );
  const destinations = groups.flatMap((group) => group.items.map((item) => item.href));
  assert.equal(new Set(destinations).size, destinations.length);
  assert.deepEqual(new Set(destinations), new Set(services.map(offeringPath)));
  assert.deepEqual(
    groups.slice(0, 3).map((group) => group.items.length),
    [5, 1, 2],
  );
});

test('talent services resolve through catalogue, search and contact while Sesame remains a platform', () => {
  const matches = filterOfferings(services, {
    query: '',
    category: 'Recursos humanos',
    partner: 'codifika',
  });
  assert.deepEqual(
    matches.map((item) => item.slug),
    ['staffing', 'hunting'],
  );
  for (const item of matches) {
    assert.equal(searchSite(item.name)[0].href, offeringPath(item));
    assert.equal(isContactSolution(item.name), true);
    assert.equal(
      validateContact({
        name: 'QA local',
        email: 'qa@example.test',
        solution: item.name,
        message: 'Consulta ficticia sobre necesidades del equipo.',
        consent: 'yes',
      }).ok,
      true,
    );
    assert.equal(Boolean(item.partner), false);
  }
  assert.equal(partners.find((item) => item.slug === 'sesame').partner, true);
  assert.equal(isContactSolution('Servicio de talento inexistente'), false);
  assert.equal(getTalentService('nube'), undefined);
  assert.equal(getTalentService('../.data'), undefined);
});

test('both talent services have independent local menu and page visuals', () => {
  const images = [];
  for (const slug of ['staffing', 'hunting']) {
    const visual = serviceNavigationImages[slug];
    assert.equal(serviceImages[slug].src, visual.src);
    assert.ok(visual.alt.length > 40);
    for (const asset of [visual.src, visual.thumbnail]) assert.ok(existsSync(`public${asset}`));
    images.push(readFileSync(`public${visual.src}`));
  }
  assert.notDeepEqual(images[0], images[1]);
});
