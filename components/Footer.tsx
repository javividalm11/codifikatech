import Link from 'next/link';
import Image from 'next/image';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div>
          <Link href="/" className="brand">
            <Image src="/images/codifika-symbol.webp" alt="" width={39} height={39} unoptimized />
            <Image
              className="original-wordmark"
              src="/images/codifika-wordmark.svg"
              alt="Codifika Technologies · Libertad digital"
              width="224"
              height="32"
              unoptimized
            />
          </Link>
          <p>
            Tecnología que conecta.
            <br />
            Software que hace avanzar.
          </p>
          <a href="mailto:comercial@codifika.net">comercial@codifika.net</a>
        </div>
        <div>
          <h2>Explora</h2>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/casos-de-exito">Casos de éxito</Link>
          <Link href="/soluciones">Soluciones y servicios</Link>
          <Link href="/productos">Productos y licencias</Link>
          <Link href="/partners">Partners tecnológicos</Link>
          <Link href="/recursos">Recursos y guías</Link>
          <Link href="/demo">Demostración conceptual</Link>
          <Link href="/contacto">Contacto</Link>
        </div>
        <div>
          <h2>Hagamos que suceda.</h2>
          <p>
            Cuéntanos dónde estás.
            <br />
            Diseñemos lo que sigue.
          </p>
          <Link href="/contacto" className="text-link">
            Iniciar una conversación
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Codifika Technologies</span>
        <div>
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/aviso-legal">Aviso legal</Link>
          <Link href="/cookies">Cookies</Link>
        </div>
        <span>Hecho para avanzar.</span>
      </div>
    </footer>
  );
}
