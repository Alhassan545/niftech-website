"use client";

interface IllustrationProps {
  className?: string;
}

export function GovernmentIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Capitol building */}
      <rect x="140" y="140" width="120" height="100" rx="4" fill="#E8EEF4" stroke="#1B3A5C" strokeWidth="2" />
      <rect x="150" y="160" width="20" height="30" rx="2" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1.5" />
      <rect x="190" y="160" width="20" height="30" rx="2" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1.5" />
      <rect x="230" y="160" width="20" height="30" rx="2" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1.5" />
      <rect x="180" y="200" width="40" height="40" rx="3" fill="#1B3A5C" opacity="0.15" />
      {/* Dome */}
      <path d="M170 140 Q200 90 230 140" fill="#E8EEF4" stroke="#1B3A5C" strokeWidth="2" />
      <line x1="200" y1="90" x2="200" y2="75" stroke="#1B3A5C" strokeWidth="2" />
      <circle cx="200" cy="72" r="4" fill="#00C9A7" />
      {/* Steps */}
      <rect x="130" y="240" width="140" height="8" rx="2" fill="#D1DBE7" />
      <rect x="120" y="248" width="160" height="8" rx="2" fill="#C8D5E3" />
      {/* Shield overlay */}
      <path d="M310 60 L330 70 L330 95 Q330 115 310 125 Q290 115 290 95 L290 70 Z" fill="#00C9A7" opacity="0.2" stroke="#00C9A7" strokeWidth="2" />
      <path d="M303 88 L308 93 L318 83" stroke="#00C9A7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Data lines */}
      <line x1="60" y1="100" x2="110" y2="100" stroke="#00C9A7" strokeWidth="1.5" opacity="0.4" />
      <line x1="60" y1="110" x2="95" y2="110" stroke="#00C9A7" strokeWidth="1.5" opacity="0.3" />
      <line x1="60" y1="120" x2="105" y2="120" stroke="#00C9A7" strokeWidth="1.5" opacity="0.4" />
      <circle cx="55" cy="100" r="3" fill="#00C9A7" opacity="0.5" />
      <circle cx="55" cy="110" r="3" fill="#00C9A7" opacity="0.4" />
      <circle cx="55" cy="120" r="3" fill="#00C9A7" opacity="0.5" />
    </svg>
  );
}

export function NgoIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Globe */}
      <circle cx="200" cy="150" r="80" fill="#E8F5F0" stroke="#00C9A7" strokeWidth="2" />
      <ellipse cx="200" cy="150" rx="40" ry="80" fill="none" stroke="#00C9A7" strokeWidth="1" opacity="0.4" />
      <line x1="120" y1="150" x2="280" y2="150" stroke="#00C9A7" strokeWidth="1" opacity="0.4" />
      <line x1="200" y1="70" x2="200" y2="230" stroke="#00C9A7" strokeWidth="1" opacity="0.4" />
      <ellipse cx="200" cy="120" rx="70" ry="15" fill="none" stroke="#00C9A7" strokeWidth="1" opacity="0.3" />
      <ellipse cx="200" cy="180" rx="70" ry="15" fill="none" stroke="#00C9A7" strokeWidth="1" opacity="0.3" />
      {/* Heart */}
      <path d="M195 120 C195 110, 175 105, 175 118 C175 130, 195 142, 195 142 C195 142, 215 130, 215 118 C215 105, 195 110, 195 120Z" fill="#FF6B6B" opacity="0.6" />
      {/* Connected nodes */}
      <circle cx="80" cy="80" r="8" fill="#1B3A5C" opacity="0.2" stroke="#1B3A5C" strokeWidth="1.5" />
      <circle cx="320" cy="80" r="8" fill="#1B3A5C" opacity="0.2" stroke="#1B3A5C" strokeWidth="1.5" />
      <circle cx="80" cy="220" r="8" fill="#1B3A5C" opacity="0.2" stroke="#1B3A5C" strokeWidth="1.5" />
      <circle cx="320" cy="220" r="8" fill="#1B3A5C" opacity="0.2" stroke="#1B3A5C" strokeWidth="1.5" />
      <line x1="88" y1="85" x2="140" y2="110" stroke="#1B3A5C" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
      <line x1="312" y1="85" x2="260" y2="110" stroke="#1B3A5C" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
      <line x1="88" y1="215" x2="140" y2="190" stroke="#1B3A5C" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
      <line x1="312" y1="215" x2="260" y2="190" stroke="#1B3A5C" strokeWidth="1" opacity="0.2" strokeDasharray="4 4" />
      {/* Lock */}
      <rect x="185" y="155" width="30" height="22" rx="4" fill="#1B3A5C" opacity="0.7" />
      <path d="M192 155 L192 148 Q200 138 208 148 L208 155" fill="none" stroke="#1B3A5C" strokeWidth="2" />
      <circle cx="200" cy="166" r="3" fill="#00C9A7" />
    </svg>
  );
}

export function EducationIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Open book */}
      <path d="M120 180 Q200 160 200 160 Q200 160 280 180 L280 240 Q200 220 200 220 Q200 220 120 240 Z" fill="#E8EEF4" stroke="#1B3A5C" strokeWidth="2" />
      <line x1="200" y1="160" x2="200" y2="220" stroke="#1B3A5C" strokeWidth="1.5" />
      {/* Lines on pages */}
      <line x1="140" y1="190" x2="185" y2="183" stroke="#B8C8D8" strokeWidth="1.5" />
      <line x1="140" y1="200" x2="185" y2="193" stroke="#B8C8D8" strokeWidth="1.5" />
      <line x1="140" y1="210" x2="185" y2="203" stroke="#B8C8D8" strokeWidth="1.5" />
      <line x1="215" y1="183" x2="260" y2="190" stroke="#B8C8D8" strokeWidth="1.5" />
      <line x1="215" y1="193" x2="260" y2="200" stroke="#B8C8D8" strokeWidth="1.5" />
      <line x1="215" y1="203" x2="260" y2="210" stroke="#B8C8D8" strokeWidth="1.5" />
      {/* Graduation cap */}
      <path d="M170 110 L200 95 L230 110 L200 125 Z" fill="#1B3A5C" />
      <rect x="196" y="110" width="8" height="25" rx="1" fill="#1B3A5C" opacity="0.7" />
      <path d="M197 135 Q200 140 203 135" fill="none" stroke="#00C9A7" strokeWidth="2" />
      {/* Shield with check */}
      <path d="M310 100 L325 108 L325 128 Q325 143 310 150 Q295 143 295 128 L295 108 Z" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" strokeWidth="1.5" />
      <path d="M304 122 L308 126 L316 118" stroke="#00C9A7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Wifi / network symbol */}
      <path d="M75 140 Q100 120 125 140" fill="none" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.3" />
      <path d="M85 140 Q100 128 115 140" fill="none" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.4" />
      <circle cx="100" cy="143" r="3" fill="#1B3A5C" opacity="0.5" />
    </svg>
  );
}

export function HealthcareIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Hospital cross */}
      <rect x="170" y="100" width="60" height="120" rx="6" fill="#E8EEF4" stroke="#1B3A5C" strokeWidth="2" />
      <rect x="145" y="130" width="110" height="60" rx="6" fill="#E8EEF4" stroke="#1B3A5C" strokeWidth="2" />
      {/* Cross symbol */}
      <rect x="190" y="140" width="20" height="40" rx="3" fill="#FF6B6B" opacity="0.6" />
      <rect x="180" y="150" width="40" height="20" rx="3" fill="#FF6B6B" opacity="0.6" />
      {/* Heart rate */}
      <polyline points="60,200 100,200 115,175 130,225 145,185 160,200 200,200" fill="none" stroke="#00C9A7" strokeWidth="2.5" opacity="0.7" />
      {/* Shield */}
      <path d="M310 80 L328 89 L328 112 Q328 130 310 138 Q292 130 292 112 L292 89 Z" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" strokeWidth="1.5" />
      <path d="M303 105 L308 110 L318 100" stroke="#00C9A7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Data dots */}
      <circle cx="80" cy="90" r="5" fill="#1B3A5C" opacity="0.15" />
      <circle cx="100" cy="75" r="5" fill="#1B3A5C" opacity="0.15" />
      <circle cx="90" cy="108" r="5" fill="#1B3A5C" opacity="0.15" />
      <line x1="80" y1="90" x2="100" y2="75" stroke="#1B3A5C" strokeWidth="1" opacity="0.15" />
      <line x1="80" y1="90" x2="90" y2="108" stroke="#1B3A5C" strokeWidth="1" opacity="0.15" />
    </svg>
  );
}

export function BankingIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Bank facade */}
      <polygon points="200,80 120,120 280,120" fill="#E8EEF4" stroke="#1B3A5C" strokeWidth="2" />
      <rect x="130" y="120" width="140" height="110" fill="#E8EEF4" stroke="#1B3A5C" strokeWidth="2" />
      {/* Columns */}
      <rect x="145" y="120" width="12" height="100" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1" />
      <rect x="175" y="120" width="12" height="100" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1" />
      <rect x="213" y="120" width="12" height="100" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1" />
      <rect x="243" y="120" width="12" height="100" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1" />
      {/* Base */}
      <rect x="115" y="230" width="170" height="10" rx="2" fill="#C8D5E3" />
      {/* Dollar sign */}
      <circle cx="200" cy="175" r="18" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" strokeWidth="1.5" />
      <text x="200" y="181" textAnchor="middle" fill="#00C9A7" fontSize="18" fontWeight="bold">$</text>
      {/* Lock */}
      <rect x="300" y="100" width="34" height="26" rx="5" fill="#1B3A5C" opacity="0.7" />
      <path d="M308 100 L308 92 Q317 80 326 92 L326 100" fill="none" stroke="#1B3A5C" strokeWidth="2.5" />
      <circle cx="317" cy="113" r="3.5" fill="#00C9A7" />
      {/* Chart bars */}
      <rect x="55" y="180" width="12" height="40" rx="2" fill="#00C9A7" opacity="0.3" />
      <rect x="72" y="165" width="12" height="55" rx="2" fill="#00C9A7" opacity="0.4" />
      <rect x="89" y="150" width="12" height="70" rx="2" fill="#00C9A7" opacity="0.5" />
    </svg>
  );
}

export function SmeIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Storefront */}
      <rect x="130" y="130" width="140" height="110" rx="4" fill="#E8EEF4" stroke="#1B3A5C" strokeWidth="2" />
      <path d="M120 130 L200 90 L280 130" fill="#1B3A5C" opacity="0.15" stroke="#1B3A5C" strokeWidth="2" />
      {/* Door */}
      <rect x="180" y="195" width="40" height="45" rx="4" fill="#1B3A5C" opacity="0.2" stroke="#1B3A5C" strokeWidth="1.5" />
      <circle cx="213" cy="218" r="3" fill="#1B3A5C" opacity="0.5" />
      {/* Window */}
      <rect x="145" y="150" width="30" height="25" rx="3" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1" />
      <rect x="225" y="150" width="30" height="25" rx="3" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1" />
      {/* Awning */}
      <path d="M125 130 Q145 145 165 130 Q185 145 205 130 Q225 145 245 130 Q265 145 280 130" fill="none" stroke="#00C9A7" strokeWidth="2" />
      {/* Shield */}
      <path d="M320 120 L338 129 L338 152 Q338 170 320 178 Q302 170 302 152 L302 129 Z" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" strokeWidth="1.5" />
      <path d="M313 145 L318 150 L328 140" stroke="#00C9A7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* People icons */}
      <circle cx="75" cy="145" r="8" fill="#1B3A5C" opacity="0.15" />
      <path d="M60 175 Q75 158 90 175" fill="#1B3A5C" opacity="0.1" />
      <circle cx="75" cy="195" r="8" fill="#1B3A5C" opacity="0.15" />
      <path d="M60 225 Q75 208 90 225" fill="#1B3A5C" opacity="0.1" />
    </svg>
  );
}

export function StartupIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Rocket */}
      <path d="M200 70 Q180 120 180 170 L220 170 Q220 120 200 70Z" fill="#E8EEF4" stroke="#1B3A5C" strokeWidth="2" />
      <circle cx="200" cy="130" r="12" fill="#00C9A7" opacity="0.3" stroke="#00C9A7" strokeWidth="1.5" />
      {/* Fins */}
      <path d="M180 155 L160 180 L180 170" fill="#1B3A5C" opacity="0.2" stroke="#1B3A5C" strokeWidth="1.5" />
      <path d="M220 155 L240 180 L220 170" fill="#1B3A5C" opacity="0.2" stroke="#1B3A5C" strokeWidth="1.5" />
      {/* Flame */}
      <path d="M188 170 Q195 195 200 200 Q205 195 212 170" fill="#FF6B6B" opacity="0.5" />
      <path d="M192 170 Q197 188 200 192 Q203 188 208 170" fill="#FFB84D" opacity="0.6" />
      {/* Stars */}
      <circle cx="120" cy="80" r="3" fill="#00C9A7" opacity="0.5" />
      <circle cx="280" cy="100" r="2" fill="#00C9A7" opacity="0.4" />
      <circle cx="300" cy="70" r="3" fill="#00C9A7" opacity="0.5" />
      <circle cx="100" cy="120" r="2" fill="#00C9A7" opacity="0.3" />
      <circle cx="320" cy="140" r="2" fill="#00C9A7" opacity="0.4" />
      {/* Growth line */}
      <polyline points="80,240 120,230 170,215 230,195 280,170 330,140" fill="none" stroke="#00C9A7" strokeWidth="2" opacity="0.4" />
      {/* Shield */}
      <path d="M60 180 L75 187 L75 205 Q75 218 60 224 Q45 218 45 205 L45 187 Z" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" strokeWidth="1.5" />
      <path d="M54 200 L58 204 L66 196" stroke="#00C9A7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TelecomIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Tower */}
      <rect x="192" y="80" width="16" height="160" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="2" />
      <rect x="186" y="75" width="28" height="12" rx="3" fill="#1B3A5C" opacity="0.3" />
      {/* Cross beams */}
      <line x1="192" y1="120" x2="208" y2="140" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.4" />
      <line x1="208" y1="120" x2="192" y2="140" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.4" />
      <line x1="192" y1="160" x2="208" y2="180" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.4" />
      <line x1="208" y1="160" x2="192" y2="180" stroke="#1B3A5C" strokeWidth="1.5" opacity="0.4" />
      {/* Antenna */}
      <line x1="200" y1="75" x2="200" y2="55" stroke="#1B3A5C" strokeWidth="2" />
      <circle cx="200" cy="52" r="4" fill="#00C9A7" />
      {/* Signal waves */}
      <path d="M170 55 Q200 30 230 55" fill="none" stroke="#00C9A7" strokeWidth="2" opacity="0.5" />
      <path d="M150 55 Q200 18 250 55" fill="none" stroke="#00C9A7" strokeWidth="1.5" opacity="0.3" />
      <path d="M135 55 Q200 5 265 55" fill="none" stroke="#00C9A7" strokeWidth="1" opacity="0.2" />
      {/* Base */}
      <path d="M170 240 L192 240 L192 200 L208 200 L208 240 L230 240" stroke="#1B3A5C" strokeWidth="2" fill="none" />
      <rect x="160" y="240" width="80" height="8" rx="2" fill="#C8D5E3" />
      {/* Data packets */}
      <rect x="80" y="120" width="30" height="18" rx="3" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" strokeWidth="1" />
      <line x1="88" y1="126" x2="102" y2="126" stroke="#00C9A7" strokeWidth="1" opacity="0.5" />
      <line x1="88" y1="132" x2="98" y2="132" stroke="#00C9A7" strokeWidth="1" opacity="0.5" />
      <rect x="290" y="150" width="30" height="18" rx="3" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" strokeWidth="1" />
      <line x1="298" y1="156" x2="312" y2="156" stroke="#00C9A7" strokeWidth="1" opacity="0.5" />
      <line x1="298" y1="162" x2="308" y2="162" stroke="#00C9A7" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export function EcommerceIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Shopping cart */}
      <path d="M100 100 L130 100 L165 190 L280 190 L300 130 L150 130" fill="none" stroke="#1B3A5C" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="180" cy="215" r="12" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="2" />
      <circle cx="260" cy="215" r="12" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="2" />
      {/* Items in cart */}
      <rect x="170" y="145" width="25" height="35" rx="3" fill="#00C9A7" opacity="0.2" stroke="#00C9A7" strokeWidth="1" />
      <rect x="205" y="150" width="25" height="30" rx="3" fill="#1B3A5C" opacity="0.1" stroke="#1B3A5C" strokeWidth="1" />
      <rect x="240" y="148" width="25" height="32" rx="3" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" strokeWidth="1" />
      {/* Lock shield */}
      <path d="M320 85 L340 94 L340 118 Q340 136 320 144 Q300 136 300 118 L300 94 Z" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" strokeWidth="2" />
      <rect x="310" y="108" width="20" height="16" rx="3" fill="#1B3A5C" opacity="0.6" />
      <path d="M315 108 L315 102 Q320 94 325 102 L325 108" fill="none" stroke="#1B3A5C" strokeWidth="2" />
      <circle cx="320" cy="116" r="2.5" fill="#00C9A7" />
      {/* Credit card */}
      <rect x="55" y="170" width="65" height="42" rx="5" fill="#1B3A5C" opacity="0.15" stroke="#1B3A5C" strokeWidth="1.5" />
      <rect x="62" y="180" width="30" height="5" rx="2" fill="#1B3A5C" opacity="0.3" />
      <rect x="62" y="195" width="20" height="3" rx="1" fill="#1B3A5C" opacity="0.2" />
      <rect x="100" y="195" width="12" height="3" rx="1" fill="#00C9A7" opacity="0.5" />
    </svg>
  );
}

export function EnterpriseIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Main building */}
      <rect x="155" y="80" width="90" height="160" rx="4" fill="#E8EEF4" stroke="#1B3A5C" strokeWidth="2" />
      {/* Windows grid */}
      {[0, 1, 2, 3, 4, 5].map((row) =>
        [0, 1, 2].map((col) => (
          <rect key={`${row}-${col}`} x={168 + col * 24} y={95 + row * 22} width="16" height="12" rx="2" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="0.8" />
        ))
      ).flat()}
      {/* Side building */}
      <rect x="245" y="140" width="50" height="100" rx="3" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1.5" />
      <rect x="105" y="160" width="50" height="80" rx="3" fill="#D1DBE7" stroke="#1B3A5C" strokeWidth="1.5" />
      {/* Base */}
      <rect x="95" y="240" width="210" height="8" rx="2" fill="#C8D5E3" />
      {/* Shield */}
      <path d="M340 70 L358 79 L358 102 Q358 120 340 128 Q322 120 322 102 L322 79 Z" fill="#00C9A7" opacity="0.15" stroke="#00C9A7" strokeWidth="2" />
      <path d="M333 95 L338 100 L348 90" stroke="#00C9A7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Network nodes */}
      <circle cx="60" cy="100" r="6" fill="#00C9A7" opacity="0.2" stroke="#00C9A7" strokeWidth="1.5" />
      <circle cx="45" cy="130" r="6" fill="#00C9A7" opacity="0.2" stroke="#00C9A7" strokeWidth="1.5" />
      <circle cx="75" cy="130" r="6" fill="#00C9A7" opacity="0.2" stroke="#00C9A7" strokeWidth="1.5" />
      <line x1="60" y1="106" x2="48" y2="124" stroke="#00C9A7" strokeWidth="1" opacity="0.3" />
      <line x1="60" y1="106" x2="72" y2="124" stroke="#00C9A7" strokeWidth="1" opacity="0.3" />
      <line x1="51" y1="130" x2="69" y2="130" stroke="#00C9A7" strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

const illustrationMap: Record<string, React.FC<IllustrationProps>> = {
  government: GovernmentIllustration,
  ngos: NgoIllustration,
  education: EducationIllustration,
  healthcare: HealthcareIllustration,
  "banking-finance": BankingIllustration,
  smes: SmeIllustration,
  startups: StartupIllustration,
  telecommunications: TelecomIllustration,
  "e-commerce": EcommerceIllustration,
  "private-enterprises": EnterpriseIllustration,
};

export function getIndustryIllustration(slug: string): React.FC<IllustrationProps> | null {
  return illustrationMap[slug] || null;
}
