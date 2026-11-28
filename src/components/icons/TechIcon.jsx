import PawPrint from './PawPrint'

/**
 * TechIcon — Renders authentic stack/tool SVG icons stored in `public/icons/tech/`.
 * Monochrome dark icons automatically invert in dark mode for crisp legibility.
 */
const ICON_FILES = {
  go: 'go.svg',
  gin: 'gin.svg',
  gorm: 'gorm.svg',
  php: 'php.svg',
  laravel: 'laravel.svg',
  codeigniter: 'codeigniter.svg',
  python: 'python.svg',
  fastapi: 'fastapi.svg',
  typescript: 'typescript.svg',
  javascript: 'javascript.svg',
  java: 'java.svg',
  html5: 'html5.svg',
  css3: 'css3.svg',
  react: 'react.svg',
  nextjs: 'nextjs.svg',
  nodejs: 'nodejs.svg',
  tailwindcss: 'tailwindcss.svg',
  drizzle: 'drizzle.svg',
  postgresql: 'postgresql.svg',
  postgis: 'postgis.svg',
  sqlserver: 'sqlserver.svg',
  mysql: 'mysql.svg',
  oracle: 'oracle.svg',
  neon: 'neon.svg',
  pgtap: 'pgtap.svg',
  git: 'git.svg',
  github: 'github.svg',
  docker: 'docker.svg',
  vitejs: 'vitejs.svg',
  vscode: 'vscode.svg',
  eslint: 'eslint.svg',
  vercel: 'vercel.svg',
  hyperledger: 'hyperledger.svg',
  n8n: 'n8n.svg',
  geoserver: 'geoserver.svg',
  geonetwork: 'geonetwork.svg',
  gmail: 'gmail.svg',
  swagger: 'swagger.svg',
  linux: 'linux.svg',
  authjs: 'authjs.svg',
  rabbitmq: 'rabbitmq.svg',
  firebase: 'firebase.svg',
  jwt: 'jsonwebtokens.svg',
  restapi: 'restapi.svg',
  cdc: 'cdc.svg',
  merkle: 'merkle.svg',
  security: 'security.svg',
  erd: 'erd.svg',
  agile: 'agile.svg',
}

// Icons with dark/black default fills that need invert in dark mode
const DARK_INVERT_ICONS = new Set(['github', 'vercel', 'nextjs', 'hyperledger'])

export default function TechIcon({ icon, size = 18, className = '' }) {
  const file = ICON_FILES[icon]
  if (!file) {
    return <PawPrint size={size} className={`text-accent shrink-0 ${className}`} />
  }

  const invertClass = DARK_INVERT_ICONS.has(icon) ? 'dark:invert' : ''

  return (
    <img
      src={`/icons/tech/${file}`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      aria-hidden="true"
      className={`w-[18px] h-[18px] object-contain shrink-0 ${invertClass} ${className}`}
    />
  )
}
