import { Key, Lock, Shield } from "lucide-react";

export default function RecoveryLayout({ children }) {
  return (
    <div className="auth-page auth-page-recovery">
      <div className="auth-panel recovery-panel">
        <div className="recovery-content">{children}</div>
      </div>
      <RecoveryIllustration />
    </div>
  );
}

export function RecoveryHeading({ icon: Icon, tone, title, children }) {
  return (
    <header className="mb-6 text-center">
      <span className={tone ? `auth-symbol auth-symbol-${tone}` : "auth-symbol"}>
        <Icon size={26} aria-hidden="true" />
      </span>
      <h1 className="auth-title">{title}</h1>
      {children && <p className="text-sm leading-relaxed text-grey-600 sm:text-base">{children}</p>}
    </header>
  );
}

function RecoveryIllustration() {
  return (
    <div className="auth-illustration recovery-illustration" aria-hidden="true">
      {/* Icons surrounding the envelope */}
      <div className="absolute top-20 left-20">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl shadow-lg flex items-center justify-center">
          <Lock className="w-6 h-6 text-white" />
        </div>
      </div>

      <div className="absolute top-32 right-16">
        <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-500 rounded-xl shadow-lg flex items-center justify-center">
          <Key className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="absolute bottom-32 left-16">
        <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-green-500 rounded-2xl shadow-lg flex items-center justify-center">
          <Shield className="w-7 h-7 text-white" />
        </div>
      </div>

      {/* Main Illustration */}
      <div className="relative z-10">
        <svg
          width="450"
          height="450"
          viewBox="0 0 450 450"
          className="drop-shadow-2xl"
        >
          {/* Background Circle */}
          <circle
            cx="225"
            cy="225"
            r="180"
            fill="url(#bgGradient)"
            opacity="0.1"
          />

          {/* Email Envelope - Main Focus */}
          <g>
            <rect
              x="150"
              y="200"
              width="150"
              height="100"
              rx="12"
              fill="#FFFFFF"
              stroke="url(#purpleGradient)"
              strokeWidth="3"
            />
            <path
              d="M150 200 L225 250 L300 200"
              stroke="url(#purpleGradient)"
              strokeWidth="3"
              fill="none"
            />

            {/* Email content lines */}
            <rect
              x="170"
              y="230"
              width="80"
              height="3"
              rx="1.5"
              fill="#E5E7EB"
            />
            <rect
              x="170"
              y="240"
              width="100"
              height="3"
              rx="1.5"
              fill="#E5E7EB"
            />
            <rect
              x="170"
              y="250"
              width="60"
              height="3"
              rx="1.5"
              fill="#E5E7EB"
            />

            {/* Security shield icon on envelope */}
            <circle cx="260" cy="265" r="12" fill="url(#greenGradient)" />
            <path
              d="M254 265 L258 269 L266 261"
              stroke="#FFFFFF"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Character - Professional Person */}
          <circle
            cx="225"
            cy="120"
            r="35"
            fill="#FEF3C7"
            stroke="#F59E0B"
            strokeWidth="3"
          />

          {/* Professional hairstyle */}
          <path
            d="M195 95 Q225 70 255 95 Q245 75 225 75 Q205 75 195 95 Z"
            fill="#4F46E5"
          />
          <path
            d="M200 90 Q225 80 250 90 L245 85 Q225 75 205 85 Z"
            fill="#6366F1"
          />

          {/* Eyes with glasses */}
          <circle
            cx="210"
            cy="115"
            r="18"
            fill="none"
            stroke="#374151"
            strokeWidth="2"
          />
          <circle
            cx="240"
            cy="115"
            r="18"
            fill="none"
            stroke="#374151"
            strokeWidth="2"
          />
          <line
            x1="228"
            y1="115"
            x2="232"
            y2="115"
            stroke="#374151"
            strokeWidth="2"
          />
          <circle cx="210" cy="115" r="3" fill="#1F2937" />
          <circle cx="240" cy="115" r="3" fill="#1F2937" />

          {/* Confident smile */}
          <path
            d="M205 135 Q225 145 245 135"
            stroke="#1F2937"
            strokeWidth="2"
            fill="none"
          />

          {/* Body - Business attire */}
          <rect
            x="200"
            y="155"
            width="50"
            height="70"
            rx="25"
            fill="#4F46E5"
          />

          {/* Arms in welcoming gesture */}
          <ellipse
            cx="180"
            cy="185"
            rx="12"
            ry="20"
            fill="#FEF3C7"
            transform="rotate(-15 180 185)"
          />
          <ellipse
            cx="270"
            cy="185"
            rx="12"
            ry="20"
            fill="#FEF3C7"
            transform="rotate(15 270 185)"
          />

          {/* Floating Security Elements */}
          <g>
            <circle
              cx="120"
              cy="160"
              r="25"
              fill="none"
              stroke="url(#purpleGradient)"
              strokeWidth="3"
              strokeDasharray="5,5"
            />
            <circle cx="120" cy="160" r="8" fill="url(#purpleGradient)" />
            <path
              d="M116 160 L118 162 L124 156"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          </g>

          <g>
            <circle
              cx="330"
              cy="180"
              r="20"
              fill="none"
              stroke="url(#greenGradient)"
              strokeWidth="3"
              strokeDasharray="3,3"
            />
            <rect
              x="325"
              y="175"
              width="10"
              height="10"
              rx="2"
              fill="url(#greenGradient)"
            />
            <path
              d="M328 178 L330 180 L332 178"
              stroke="#FFFFFF"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
            />
          </g>

          {/* Password Reset Flow Visualization */}
          <g>
            {/* Arrow from person to email */}
            <path
              d="M245 140 Q280 160 260 180"
              stroke="url(#purpleGradient)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
              markerEnd="url(#arrowhead)"
            />

            {/* Arrow from email to lock */}
            <path
              d="M300 240 Q350 260 320 300"
              stroke="url(#greenGradient)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
              markerEnd="url(#arrowhead2)"
            />
          </g>

          {/* New Password Lock */}
          <g>
            <rect
              x="290"
              y="320"
              width="60"
              height="40"
              rx="8"
              fill="url(#greenGradient)"
            />
            <rect
              x="300"
              y="330"
              width="40"
              height="20"
              rx="4"
              fill="#FFFFFF"
              opacity="0.3"
            />
            <circle
              cx="320"
              cy="300"
              r="15"
              fill="none"
              stroke="url(#greenGradient)"
              strokeWidth="4"
            />
            <circle cx="320" cy="340" r="3" fill="#FFFFFF" />
          </g>

          {/* Floating Books - Security Themed */}
          <g>
            <rect
              x="80"
              y="100"
              width="40"
              height="30"
              rx="4"
              fill="url(#bookGradient1)"
            />
            <rect
              x="85"
              y="105"
              width="30"
              height="20"
              rx="2"
              fill="rgba(255,255,255,0.3)"
            />
            <path
              d="M90 115 L95 110 L105 115"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              fill="none"
            />
          </g>

          <g>
            <rect
              x="350"
              y="120"
              width="35"
              height="25"
              rx="3"
              fill="url(#bookGradient2)"
            />
            <rect
              x="355"
              y="125"
              width="25"
              height="15"
              rx="2"
              fill="rgba(255,255,255,0.3)"
            />
            <circle cx="367" cy="132" r="3" fill="#FFFFFF" />
          </g>

          {/* Digital Sparkles */}
          <g>
            <circle cx="150" cy="80" r="4" fill="#A855F7" />
            <circle cx="370" cy="90" r="3" fill="#EC4899" />
            <circle cx="60" cy="280" r="3.5" fill="#10B981" />
            <circle cx="380" cy="350" r="4" fill="#F59E0B" />
          </g>

          {/* Gradient Definitions */}
          <defs>
            <linearGradient
              id="bgGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>

            <linearGradient
              id="purpleGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>

            <linearGradient
              id="greenGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>

            <linearGradient
              id="bookGradient1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>

            <linearGradient
              id="bookGradient2"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#DB2777" />
            </linearGradient>

            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#8B5CF6" />
            </marker>

            <marker
              id="arrowhead2"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#10B981" />
            </marker>
          </defs>
        </svg>
      </div>

      {/* Enhanced Background Decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-40 h-40 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-20 w-32 h-32 bg-gradient-to-br from-green-300 to-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-36 h-36 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full blur-3xl"></div>
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" className="absolute inset-0">
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="1"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </div>
  );
}
