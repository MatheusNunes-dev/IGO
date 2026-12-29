/** Logotipo oficial redesenhado em vetor a partir da versão pública. Substituir pelo arquivo original da clínica. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="154 54 171 174" aria-hidden="true" className={className}>
      <MarkPaths />
    </svg>
  );
}

function MarkPaths() {
  return (
    <>
      <path
        d="M180 133 172 99.5C168 81 181.5 66.2 199.5 66.2 218 66.2 226.5 83 241.7 83 257 83 266 66.2 284.5 66.2 302.5 66.2 316 81 312 99.5L288.7 198C286 207.5 280 208.5 274.5 208.5 264 208.5 261 200 253 188.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="21"
        strokeLinejoin="round"
      />
      <path
        d="M208.3 122.2a52.3 52.3 0 1 0 0 104.6a52.3 52.3 0 1 0 0-104.6ZM202 149h10.2v19h19.2v10.3h-19.2v19H202v-19h-18.8V168H202Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="154 54 506 174"
      role="img"
      aria-label="IGO — Instituto Guskuma de Odontologia"
      className={className}
    >
      <MarkPaths />
      <g
        transform="translate(276 -169.5)"
        fill="none"
        stroke="currentColor"
        strokeWidth="21"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M106.5 266.5V354.5" />
        <path d="M236 281A44 44 0 1 0 236 340.5V310.5" />
        <path d="M234 312C221 318 204 315 191.5 301.5" strokeWidth="17" />
        <circle cx="328.7" cy="310.5" r="44.5" />
      </g>
    </svg>
  );
}
