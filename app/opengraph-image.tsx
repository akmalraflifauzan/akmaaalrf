import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const profile = await getProfile();
  const name = profile?.name ?? "Your Name";
  const role = profile?.role ?? "IT Student";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0A0A0A",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#A3A3A3" }}>
          Portfolio
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 72,
            fontWeight: 700,
            color: "#FAFAFA",
          }}
        >
          {name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 36,
            fontWeight: 700,
            color: "#F43F5E",
          }}
        >
          {role}
        </div>
      </div>
    ),
    { ...size }
  );
}
