import Image from 'next/image';
import type { Offering } from '@/lib/content';
import { serviceImages } from '@/lib/service-images';
import { magnaverumMedia } from '@/lib/magnaverum-media';
import PartnerLogo from './PartnerLogo';
import styles from './CardMedia.module.css';

type Photo = { src: string; position?: string; fit?: 'contain' | 'cover' };
type MediaProps = { compact?: boolean; sizes?: string; className?: string };
const cardSizes = '(max-width: 760px) 100vw, (max-width: 1100px) 33vw, 384px';

function frameClass(compact: boolean, className: string) {
  return `${styles.frame} ${compact ? styles.thumbnail : 'card-visual'} ${className}`;
}

/** Decorative media; the card heading supplies the accessible name. */
export function CardPhoto({
  image,
  compact = false,
  sizes = compact ? '72px' : cardSizes,
  className = '',
}: MediaProps & { image: Photo }) {
  return (
    <div className={frameClass(compact, className)} data-card-media="photo" aria-hidden="true">
      <Image
        className={styles.photo}
        src={image.src}
        alt=""
        fill
        sizes={sizes}
        style={{ objectPosition: image.position || '50% 50%', objectFit: image.fit || 'cover' }}
      />
    </div>
  );
}

export default function OfferingMedia({
  item,
  compact = false,
  sizes,
  className = '',
}: MediaProps & { item: Pick<Offering, 'slug' | 'name' | 'partner'> }) {
  if (item.slug === 'magnaverum')
    return (
      <CardPhoto
        image={{
          src: compact ? magnaverumMedia.thumbnail : magnaverumMedia.universe.src,
          fit: 'contain',
        }}
        compact={compact}
        sizes={sizes}
        className={className}
      />
    );
  if (item.partner)
    return (
      <div className={frameClass(compact, className)} data-card-media="logo" aria-hidden="true">
        <PartnerLogo slug={item.slug} name={item.name} decorative />
      </div>
    );
  return (
    <CardPhoto
      image={serviceImages[item.slug] || { src: '/images/digital-core.webp' }}
      compact={compact}
      sizes={sizes}
      className={className}
    />
  );
}
