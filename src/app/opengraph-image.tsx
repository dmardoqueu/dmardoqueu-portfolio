import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** OG image gerada no estilo Afterglow: preto quente, serifa, âmbar. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0a08",
          color: "#ece8df",
          padding: 72,
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: 4,
            color: "#8a8578",
          }}
        >
          <span>FULL STACK DEVELOPER</span>
          <span style={{ color: "#e8a33d" }}>● DISPONÍVEL</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 96, lineHeight: 1.05 }}>Diôgo</span>
          <span style={{ fontSize: 96, lineHeight: 1.05, fontStyle: "italic", color: "#e8a33d" }}>
            Mardoqueu
          </span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #33302a",
            paddingTop: 28,
            fontSize: 22,
            letterSpacing: 3,
            color: "#8a8578",
          }}
        >
          <span>REACT · NEXT.JS · VUE · NODE.JS · TYPESCRIPT</span>
          <span>github.com/dmardoqueu</span>
        </div>
      </div>
    ),
    size,
  );
}
