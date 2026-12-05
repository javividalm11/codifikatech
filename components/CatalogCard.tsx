import Link from 'next/link';
import { offeringPath, type Offering } from '@/lib/content';
import OfferingMedia from './CardMedia';

export default function CatalogCard({ item }: { item: Offering }) {
  return (
    <Link className="catalog-card" href={offeringPath(item)}>
      <OfferingMedia item={item} />
      <div className="card-body">
        <p className="eyebrow">{item.category}</p>
        <h2>{item.name}</h2>
        <p>{item.intro}</p>
        <span className="text-link">Explorar {item.partner ? 'plataforma' : 'servicio'}</span>
      </div>
    </Link>
  );
}
