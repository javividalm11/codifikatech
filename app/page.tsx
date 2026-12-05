import HomeExperience from '@/components/HomeExperience';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata(
  'Tecnología que hace avanzar tu negocio',
  'Desarrollo de software, integraciones y plataformas especializadas para conectar tu operación. Explora los servicios y partners de CODIFIKA.',
  '/',
);
export default function Home() {
  return <HomeExperience />;
}
