import { ImageResponse } from "next/og";

export const alt = "IGO Instituto Guskuma de Odontologia: implantes dentários em Curitiba";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#434c92",
          color: "#fff",
        }}
      >
        <svg width="133" height="136" viewBox="154 54 171 174">
          <path d="M180 133 172 99.5C168 81 181.5 66.2 199.5 66.2 218 66.2 226.5 83 241.7 83 257 83 266 66.2 284.5 66.2 302.5 66.2 316 81 312 99.5L288.7 198C286 207.5 280 208.5 274.5 208.5 264 208.5 261 200 253 188.5" fill="none" stroke="#fff" strokeWidth="21" strokeLinejoin="round" />
          <path d="M208.3 122.2a52.3 52.3 0 1 0 0 104.6a52.3 52.3 0 1 0 0-104.6ZM202 149h10.2v19h19.2v10.3h-19.2v19H202v-19h-18.8V168H202Z" fill="#fff" fillRule="evenodd" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.1 }}>Implantes dentários em Curitiba</div>
          <div style={{ fontSize: 34, marginTop: 24, color: "#c9cde6" }}>
            IGO Instituto Guskuma de Odontologia
          </div>
        </div>
      </div>
    ),
    size,
  );
}
