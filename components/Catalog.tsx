'use client';
import { useLocationSearch } from '@/lib/client-state';
import { Search } from 'lucide-react';
import { offerings } from '@/lib/content';
import { catalogPartners, filterOfferings } from '@/lib/catalog';
import CatalogCard from './CatalogCard';
import PartnerShowcase from './PartnerShowcase';
export default function Catalog({
  onlyPartners = false,
  onlyServices = false,
  categoryConstraint = '',
}: {
  onlyPartners?: boolean;
  onlyServices?: boolean;
  categoryConstraint?: string;
}) {
  const search = useLocationSearch();
  const params = new URLSearchParams(search);
  const query = params.get('q') || '';
  const category = categoryConstraint || params.get('categoria') || 'Todas';
  const partner = params.get('partner') || 'Todos';
  function update(key: string, value: string) {
    const next = new URL(window.location.href);
    if (!value || value === 'Todas' || value === 'Todos') next.searchParams.delete(key);
    else next.searchParams.set(key, value);
    window.history.replaceState(null, '', next);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  function reset() {
    const next = new URL(window.location.href);
    ['q', 'categoria', 'partner'].forEach((key) => next.searchParams.delete(key));
    window.history.replaceState(null, '', next);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  const base = offerings.filter(
    (x) =>
      (onlyPartners ? x.partner : onlyServices ? !x.partner : true) &&
      (!categoryConstraint || x.category === categoryConstraint),
  );
  const cats = [...new Set(base.map((x) => x.category))];
  const results = filterOfferings(base, { query, category, partner });
  return (
    <>
      <div className="catalog-tools">
        <label className="search">
          <Search size={20} />
          <input
            aria-label="Buscar soluciones"
            placeholder="¿Qué necesita tu empresa?"
            type="search"
            value={query}
            onChange={(e) => update('q', e.target.value)}
          />
        </label>
        {!categoryConstraint && (
          <label className="select-label">
            Categoría
            <select value={category} onChange={(e) => update('categoria', e.target.value)}>
              <option>Todas</option>
              {cats.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        )}
        {!onlyServices && (
          <label className="select-label">
            Partner
            <select value={partner} onChange={(e) => update('partner', e.target.value)}>
              <option value="Todos">Todos</option>
              {!onlyPartners && <option value="codifika">Servicios CODIFIKA</option>}
              {catalogPartners
                .filter((item) => !categoryConstraint || item.category === categoryConstraint)
                .map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
            </select>
          </label>
        )}
      </div>
      {(query || (!categoryConstraint && category !== 'Todas') || partner !== 'Todos') && (
        <button className="filter-reset" onClick={reset}>
          Limpiar filtros
        </button>
      )}
      <p className="result-count" role="status">
        {results.length} {results.length === 1 ? 'solución disponible' : 'soluciones disponibles'}
      </p>
      {onlyPartners && results.length > 0 ? (
        <PartnerShowcase key={results.map((item) => item.slug).join(':')} items={results} />
      ) : (
        <div className="catalog-grid">
          {results.map((x) => (
            <CatalogCard key={x.slug} item={x} />
          ))}
        </div>
      )}
      {!results.length && (
        <div className="empty">
          <h2>No encontramos coincidencias.</h2>
          <p>Prueba con otra palabra o explora todas las categorías.</p>
          <button className="button" onClick={reset}>
            Restablecer búsqueda
          </button>
        </div>
      )}
    </>
  );
}
