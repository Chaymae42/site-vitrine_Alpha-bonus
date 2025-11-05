"use client"

export default function AnimatedHeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-white">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50 to-white"></div>

      {/* Animated Floating Elements representing AlphaBonus activities */}

      {/* 1. INVESTISSEMENT - Graphique montant (coin haut gauche) */}
      <div className="absolute top-20 left-10 opacity-20 animate-float-slow">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <rect x="20" y="80" width="12" height="30" fill="#4E6182" rx="2" />
          <rect x="40" y="60" width="12" height="50" fill="#4E6182" rx="2" />
          <rect x="60" y="40" width="12" height="70" fill="#E9550C" rx="2" />
          <rect x="80" y="20" width="12" height="90" fill="#E9550C" rx="2" />
          <polyline points="26,80 46,60 66,40 86,20" stroke="#4E6182" strokeWidth="2" fill="none" />
        </svg>
      </div>

      {/* 2. DIGITAL - Cercles connectés (coin haut droit) */}
      <div className="absolute top-40 right-20 opacity-20 animate-float-fast">
        <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
          <circle cx="35" cy="35" r="20" stroke="#4E6182" strokeWidth="2" />
          <circle cx="105" cy="35" r="20" stroke="#E9550C" strokeWidth="2" />
          <circle cx="70" cy="105" r="20" stroke="#4E6182" strokeWidth="2" />
          <circle cx="35" cy="35" r="8" fill="#E9550C" />
          <circle cx="105" cy="35" r="8" fill="#4E6182" />
          <circle cx="70" cy="105" r="8" fill="#E9550C" />
          <line x1="35" y1="35" x2="105" y2="35" stroke="#4E6182" strokeWidth="1" strokeDasharray="4" />
          <line x1="105" y1="35" x2="70" y2="105" stroke="#E9550C" strokeWidth="1" strokeDasharray="4" />
          <line x1="70" y1="105" x2="35" y2="35" stroke="#4E6182" strokeWidth="1" strokeDasharray="4" />
        </svg>
      </div>

      {/* 3. FORMATION - Livres empilés (milieu gauche) */}
      <div className="absolute top-1/2 left-16 opacity-20 animate-float-medium -translate-y-1/2">
        <svg width="100" height="120" viewBox="0 0 100 120" fill="none">
          <rect x="10" y="80" width="80" height="30" fill="#E9550C" rx="2" />
          <rect x="10" y="50" width="80" height="30" fill="#4E6182" rx="2" />
          <rect x="10" y="20" width="80" height="30" fill="#E9550C" rx="2" />
          <line x1="10" y1="85" x2="90" y2="85" stroke="white" strokeWidth="1" opacity="0.5" />
          <line x1="10" y1="55" x2="90" y2="55" stroke="white" strokeWidth="1" opacity="0.5" />
        </svg>
      </div>

      {/* 4. RECRUTEMENT - Personnes connectées (milieu droit) */}
      <div className="absolute top-1/2 right-20 opacity-20 animate-float-slow -translate-y-1/2">
        <svg width="130" height="100" viewBox="0 0 130 100" fill="none">
          {/* Personne 1 */}
          <circle cx="20" cy="25" r="12" fill="#4E6182" />
          <rect x="10" y="40" width="20" height="30" fill="#4E6182" rx="2" />
          {/* Personne 2 */}
          <circle cx="65" cy="20" r="12" fill="#E9550C" />
          <rect x="55" y="35" width="20" height="35" fill="#E9550C" rx="2" />
          {/* Personne 3 */}
          <circle cx="110" cy="30" r="12" fill="#4E6182" />
          <rect x="100" y="45" width="20" height="25" fill="#4E6182" rx="2" />
          {/* Connections */}
          <line x1="30" y1="35" x2="55" y2="30" stroke="#E9550C" strokeWidth="2" />
          <line x1="75" y1="32" x2="100" y2="40" stroke="#4E6182" strokeWidth="2" />
        </svg>
      </div>

      {/* 5. INCUBATION - Ampoule avec croissance (bas centre) */}
      <div className="absolute bottom-20 left-1/2 opacity-20 animate-float-fast -translate-x-1/2">
        <svg width="110" height="130" viewBox="0 0 110 130" fill="none">
          {/* Ampoule */}
          <circle cx="55" cy="40" r="25" fill="#E9550C" opacity="0.3" />
          <path
            d="M 40 50 Q 40 70 45 80 L 65 80 Q 70 70 70 50 Q 70 35 55 30 Q 40 35 40 50"
            fill="none"
            stroke="#4E6182"
            strokeWidth="2"
          />
          {/* Culot */}
          <rect x="48" y="80" width="14" height="8" fill="#4E6182" />
          <line x1="45" y1="88" x2="65" y2="88" stroke="#4E6182" strokeWidth="2" />
          <line x1="45" y1="95" x2="65" y2="95" stroke="#4E6182" strokeWidth="2" />
          {/* Symbole croissance */}
          <polyline points="30,110 40,100 50,105 60,85" stroke="#E9550C" strokeWidth="2" fill="none" />
          <circle cx="60" cy="85" r="3" fill="#E9550C" />
        </svg>
      </div>

      {/* Subtle Lines for movement effect */}
      <div className="absolute inset-0 animate-pulse opacity-10">
        <svg width="100%" height="100%" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#4E6182" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </div>
  )
}
