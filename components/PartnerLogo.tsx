import Image from 'next/image';

const highResolutionLogos: Record<string, string> = {
  renova: 'renova.svg',
  bitrix24: 'bitrix24.svg',
  facetec: 'facetec.png',
  phonexia: 'phonexia.svg',
  nubarium: 'nubarium.svg',
  magnaverum: 'magnaverum.svg',
  verkada: 'verkada.svg',
  sesame: 'sesame.svg',
  harmony: 'harmony.svg',
  claude: 'claude.svg',
};

export default function PartnerLogo({
  slug,
  name,
  decorative = false,
}: {
  slug: string;
  name: string;
  decorative?: boolean;
}) {
  return (
    <Image
      className="partner-logo"
      src={
        highResolutionLogos[slug]
          ? `/images/partners/hd/${highResolutionLogos[slug]}`
          : `/images/partners/${slug}.webp`
      }
      alt={decorative ? '' : name}
      width={240}
      height={97}
      loading="lazy"
      unoptimized
    />
  );
}
