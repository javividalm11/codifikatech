import PreviewRedirect from '@/components/PreviewRedirect';
import { marketplacePortalUrl } from '@/lib/portal-links';
export const metadata = { title: 'Iniciar sesión', robots: { index: false, follow: false } };
export default function Page() { return <PreviewRedirect href={marketplacePortalUrl} />; }
