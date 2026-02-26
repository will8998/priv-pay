import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'PRIV — Confidential Payments on Solana';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0A2540',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Logo mark */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 16,
            background: '#059669',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 32,
          }}
        >
          <span style={{ color: 'white', fontSize: 48, fontWeight: 700 }}>P</span>
        </div>

        {/* Title */}
        <div
          style={{
            color: 'white',
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            marginBottom: 16,
          }}
        >
          PRIV
        </div>

        {/* Subtitle */}
        <div
          style={{
            color: '#8898AA',
            fontSize: 28,
            fontWeight: 400,
            letterSpacing: '-0.01em',
          }}
        >
          Confidential Payments on Solana
        </div>

        {/* Feature pills */}
        <div
          style={{
            display: 'flex',
            gap: 16,
            marginTop: 40,
          }}
        >
          {['Stealth Addresses', 'Invoice Links', 'Milestone Escrow', 'Multi-sig'].map(
            (feature) => (
              <div
                key={feature}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 8,
                  padding: '10px 20px',
                  color: '#E3E8EE',
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                {feature}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
