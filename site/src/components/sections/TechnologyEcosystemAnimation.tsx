import { useId } from 'react'

export function TechnologyEcosystemAnimation() {
  const rawId = useId()
  const id = rawId.replace(/:/g, '')

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 1000 1000"
        role="img"
        aria-labelledby={`${id}-title ${id}-desc`}
        className="w-full h-auto block rounded-2xl shadow-2xl"
      >
        <title id={`${id}-title`}>JwithKP Technology Ecosystem</title>
        <desc id={`${id}-desc`}>
          An animated isometric illustration of infrastructure, security, cloud, and software connected to the central JwithKP hub.
        </desc>

        <style>{`
          @keyframes ${id}-pulseGlow {
            0%, 100% { opacity: 0.45; transform: scale(1); }
            50% { opacity: 0.9; transform: scale(1.06); }
          }
          @keyframes ${id}-blinkFast {
            0%, 49%, 100% { opacity: 1; }
            50%, 99% { opacity: 0.2; }
          }
          @keyframes ${id}-blinkSlow {
            0%, 70%, 100% { opacity: 0.95; }
            75%, 95% { opacity: 0.2; }
          }
          @keyframes ${id}-radarSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes ${id}-nodePulse {
            0%, 100% { opacity: 0.55; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.65); }
          }
          @keyframes ${id}-codeLine {
            0%, 100% { opacity: 0.45; }
            50% { opacity: 1; }
          }

          .${id}-hub-glow {
            transform-box: fill-box;
            transform-origin: center;
            animation: ${id}-pulseGlow 3.6s ease-in-out infinite;
          }
          .${id}-led-1 { animation: ${id}-blinkFast 1.5s steps(1) infinite; }
          .${id}-led-2 { animation: ${id}-blinkSlow 2.3s ease-in-out infinite 0.4s; }
          .${id}-led-3 { animation: ${id}-blinkFast 2.0s steps(1) infinite 0.9s; }
          .${id}-radar-sweep {
            transform-box: fill-box;
            transform-origin: center;
            animation: ${id}-radarSpin 7s linear infinite;
          }
          .${id}-cloud-node {
            transform-box: fill-box;
            transform-origin: center;
            animation: ${id}-nodePulse 2.8s ease-in-out infinite;
          }
          .${id}-cloud-node-delay {
            transform-box: fill-box;
            transform-origin: center;
            animation: ${id}-nodePulse 2.8s ease-in-out infinite 1.2s;
          }
          .${id}-code-active {
            animation: ${id}-codeLine 2.2s ease-in-out infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .${id}-hub-glow,
            .${id}-led-1,
            .${id}-led-2,
            .${id}-led-3,
            .${id}-radar-sweep,
            .${id}-cloud-node,
            .${id}-cloud-node-delay,
            .${id}-code-active {
              animation: none !important;
            }
            .${id}-packets {
              display: none;
            }
          }
        `}</style>

        <defs>
          <radialGradient id={`${id}-hubHalo`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#071225" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-hubPad`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0D2244" />
            <stop offset="75%" stopColor="#091730" />
            <stop offset="100%" stopColor="#071225" />
          </radialGradient>
          <filter id={`${id}-neonGlow`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={`${id}-logoShadow`} x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#020617" floodOpacity="0.85" />
          </filter>
        </defs>

        {/* Approved 3D Isometric Artwork Base (WebP) */}
        <image
          href="/images/ecosystem-bg.webp"
          x="0"
          y="0"
          width="1000"
          height="1000"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* Circuit Data Packet Overlays */}
        <g fill="none" className={`${id}-packets`}>
          <path id={`${id}-path-infra`} d="M 335 325 L 405 375 L 445 415" stroke="none" />
          <path id={`${id}-path-sec`} d="M 665 325 L 595 375 L 555 415" stroke="none" />
          <path id={`${id}-path-cloud`} d="M 335 675 L 405 625 L 445 585" stroke="none" />
          <path id={`${id}-path-soft`} d="M 665 675 L 595 625 L 555 585" stroke="none" />

          <circle r="4" fill="#67E8F9" filter={`url(#${id}-neonGlow)`}>
            <animateMotion dur="3.0s" repeatCount="indefinite">
              <mpath href={`#${id}-path-infra`} />
            </animateMotion>
          </circle>
          <circle r="4" fill="#67E8F9" filter={`url(#${id}-neonGlow)`}>
            <animateMotion dur="3.4s" repeatCount="indefinite" begin="0.8s">
              <mpath href={`#${id}-path-sec`} />
            </animateMotion>
          </circle>
          <circle r="4" fill="#67E8F9" filter={`url(#${id}-neonGlow)`}>
            <animateMotion dur="3.2s" repeatCount="indefinite" begin="1.4s">
              <mpath href={`#${id}-path-cloud`} />
            </animateMotion>
          </circle>
          <circle r="4" fill="#F97316" filter={`url(#${id}-neonGlow)`}>
            <animateMotion dur="2.9s" repeatCount="indefinite" begin="0.4s">
              <mpath href={`#${id}-path-soft`} />
            </animateMotion>
          </circle>
        </g>

        {/* Infrastructure LED Overlays */}
        <g filter={`url(#${id}-neonGlow)`}>
          <circle cx="95" cy="175" r="2" fill="#22D3EE" className={`${id}-led-1`} />
          <circle cx="135" cy="150" r="2" fill="#4ADE80" className={`${id}-led-2`} />
          <circle cx="175" cy="125" r="2" fill="#22D3EE" className={`${id}-led-3`} />
        </g>

        {/* Security Radar Sweep */}
        <g className={`${id}-radar-sweep`}>
          <circle cx="795" cy="245" r="46" fill="none" stroke="#22D3EE" strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="6 6" />
          <line x1="795" y1="245" x2="838" y2="232" stroke="#22D3EE" strokeWidth="1.8" strokeOpacity="0.75" filter={`url(#${id}-neonGlow)`} />
        </g>

        {/* Cloud Pulse Nodes */}
        <g filter={`url(#${id}-neonGlow)`}>
          <circle cx="155" cy="765" r="3.5" fill="#22D3EE" className={`${id}-cloud-node`} />
          <circle cx="245" cy="805" r="3.5" fill="#38BDF8" className={`${id}-cloud-node-delay`} />
        </g>

        {/* Software Code Indicators */}
        <g filter={`url(#${id}-neonGlow)`}>
          <rect x="818" y="705" width="32" height="3" rx="1.5" fill="#22D3EE" className={`${id}-code-active`} />
          <rect x="818" y="714" width="44" height="3" rx="1.5" fill="#F97316" className={`${id}-code-active`} />
        </g>

        {/* Central Hub (Transparent Official JK Mark) */}
        <g>
          <ellipse cx="500" cy="492" rx="74" ry="44" fill={`url(#${id}-hubPad)`} stroke="#22D3EE" strokeOpacity="0.5" strokeWidth="1.5" />
          <circle cx="500" cy="492" r="78" fill={`url(#${id}-hubHalo)`} className={`${id}-hub-glow`} />
          <image
            href="/images/jk-mark-on-dark.webp"
            x="456"
            y="456"
            width="88"
            height="72"
            preserveAspectRatio="xMidYMid meet"
            filter={`url(#${id}-logoShadow)`}
          />
        </g>
      </svg>
    </div>
  )
}

export default TechnologyEcosystemAnimation
