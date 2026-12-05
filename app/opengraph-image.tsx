export const dynamic = 'force-static';
import { ImageResponse } from 'next/og';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'CODIFIKA · Tecnología que hace avanzar tu negocio';
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#101c30',
        color: 'white',
        width: '100%',
        height: '100%',
        padding: '70px',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', fontSize: 42 }}>
        codifika<span style={{ color: '#7ba0ff' }}>.</span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontSize: 78,
          letterSpacing: '-4px',
          lineHeight: 1.05,
        }}
      >
        <span>La tecnología conecta.</span>
        <span style={{ color: '#8daaff' }}>Tu negocio avanza.</span>
      </div>
      <div style={{ display: 'flex', fontSize: 22, color: '#c6d4eb' }}>
        Software · Integraciones · Soluciones empresariales
      </div>
    </div>,
    size,
  );
}
