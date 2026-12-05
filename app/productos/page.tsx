import { pageMetadata } from '@/lib/metadata';
import { ProductDirectory } from '@/components/ProductPages';
export const metadata = pageMetadata(
  'Productos',
  'Conoce productos, beneficios y licenciamiento: CRM, biometría, datos, educación, seguridad física, drones, energía y recursos humanos.',
  '/productos',
);
export default function Page() {
  return <ProductDirectory />;
}
