const orbs = [
  { width: 600, height: 600, background: '#a78bfa', top: -150, left: -150, duration: 18, delay: 0 },
  { width: 450, height: 450, background: '#67e8f9', top: 100, right: -100, duration: 22, delay: -6 },
  { width: 350, height: 350, background: '#f9a8d4', bottom: -100, left: '25%', duration: 16, delay: -3 },
  { width: 300, height: 300, background: '#86efac', bottom: 60, right: '15%', duration: 20, delay: -10 },
]

export default function OrbBackground() {
  return (
    <>
      <style>{`
        @keyframes orbFloat {
          0%   { transform: translate(0px, 0px) scale(1); }
          25%  { transform: translate(18px, -22px) scale(1.04); }
          50%  { transform: translate(-12px, 16px) scale(0.97); }
          75%  { transform: translate(20px, 10px) scale(1.03); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
      `}</style>
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', backgroundColor: '#f8f7ff' }}>
        {orbs.map((orb, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: orb.width,
            height: orb.height,
            borderRadius: '9999px',
            background: orb.background,
            filter: 'blur(120px)',
            opacity: 0.35,
            top: orb.top ?? 'auto',
            bottom: orb.bottom ?? 'auto',
            left: orb.left ?? 'auto',
            right: orb.right ?? 'auto',
            animation: `orbFloat ${orb.duration}s linear infinite`,
            animationDelay: `${orb.delay}s`,
          }} />
        ))}
      </div>
    </>
  )
}