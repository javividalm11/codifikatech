import Image from 'next/image';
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
      src={`/images/partners/${slug}.webp`}
      alt={decorative ? '' : name}
      width={240}
      height={97}
      loading="lazy"
      unoptimized
    />
  );
}
