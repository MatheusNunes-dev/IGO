import type { CSSProperties } from "react";

const thread = Array.from({ length: 9 }, (_, i) => {
  const y = 292 + i * 17;
  const half = 25 - i * 1.5;
  return `M${200 - half - 5} ${y + 5}L${200 + half + 5} ${y - 4}`;
}).join("");

/** Ilustração própria: corte simplificado de implante, pilar e coroa entre dois dentes naturais. */
function ImplantDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
      role="img"
      aria-label="Ilustração em corte: o implante fica no osso, no lugar da raiz; o pilar atravessa a gengiva; a coroa é a parte visível do dente."
      className={className}
    >
      {/* osso e gengiva */}
      <path d="M0 282C60 262 110 292 152 280H248C290 292 340 262 400 282V500H0Z" fill="#2b3062" />
      <path
        d="M0 232C46 206 100 206 158 236L160 281C110 292 60 262 0 282ZM400 232C354 206 300 206 242 236L240 281C290 292 340 262 400 282Z"
        fill="#626bae"
      />
      {/* dentes vizinhos */}
      <g fill="#c9cde6" fillOpacity=".34" stroke="#c9cde6" strokeWidth="2.5" strokeLinejoin="round">
        <path d="M14 118C10 78 34 66 56 78 72 86 82 86 96 78 120 66 140 82 134 122 130 152 124 178 120 214 116 270 110 330 98 384 94 402 82 400 80 384L74 306 66 384C64 402 50 402 46 384 34 330 32 270 28 214 24 178 18 152 14 118Z" />
        <path d="M266 118C262 78 286 66 308 78 324 86 334 86 348 78 372 66 392 82 386 122 382 152 376 178 372 214 368 270 362 330 350 384 346 402 334 400 332 384L326 306 318 384C316 402 302 402 298 384 286 330 284 270 280 214 276 178 270 152 266 118Z" />
      </g>
      {/* implante */}
      <path d="M173 276H227V300L216 432C214 446 186 446 184 432L173 300Z" fill="#eceef6" />
      <path d={thread} stroke="#626bae" strokeWidth="5" strokeLinecap="round" />
      {/* pilar */}
      <path d="M182 186H218L224 270H176Z" fill="#b49a73" />
      {/* coroa */}
      <path
        d="M140 116C136 76 162 64 182 76 194 83 206 83 218 76 238 64 264 76 260 116 257 148 250 176 236 222 226 232 174 232 164 222 150 176 143 148 140 116Z"
        fill="#fff"
      />
      {/* a partir do tablet: linhas até os nomes ao lado */}
      <path className="max-md:hidden" d="M261 110H400M226 236H400M224 350H400" stroke="#fff" strokeWidth="1.25" />
      {/* celular: números que correspondem à lista abaixo */}
      <g className="md:hidden" fontFamily="var(--font-dm-sans)" fontSize="19" fontWeight="600" textAnchor="middle" fill="#fff">
        <circle cx="200" cy="146" r="18" fill="#434c92" />
        <text x="200" y="152.5">1</text>
        <circle cx="200" cy="244" r="16" fill="#171b3b" />
        <text x="200" y="250.5">2</text>
        <circle cx="200" cy="350" r="18" fill="#434c92" />
        <text x="200" y="356.5">3</text>
      </g>
    </svg>
  );
}

/* "at" é a altura da linha no desenho, em % do viewBox */
const parts = [
  { name: "Coroa", text: "É o dente que aparece, feito para combinar com os seus.", at: "22%" },
  { name: "Pilar", text: "Liga o implante à prótese, atravessando a gengiva.", at: "47.2%" },
  { name: "Implante", text: "Fica no osso e faz o papel da raiz.", at: "70%" },
];

/** Desenho com o nome de cada peça ao lado dela. No celular, vira desenho e lista numerada. */
export function ImplantFigure({ className = "" }: { className?: string }) {
  return (
    <div className={`md:grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] ${className}`}>
      <ImplantDiagram className="mx-auto w-full max-w-[24rem] md:max-w-none" />
      <ol className="mt-9 space-y-5 md:relative md:mt-0 md:space-y-0">
        {parts.map((p, i) => (
          <li
            key={p.name}
            style={{ "--at": p.at } as CSSProperties}
            className="flex gap-4 md:absolute md:inset-x-0 md:top-(--at) md:-mt-4 md:pl-4"
          >
            <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo font-medium md:hidden">
              {i + 1}
            </span>
            <p className="leading-snug">
              <strong className="block font-display text-h3 font-medium">{p.name}</strong>
              <span className="mt-1 block text-note text-haze">{p.text}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
