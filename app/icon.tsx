import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/data";
import { initialsOf } from "@/lib/utils";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  const profile = await getProfile();
  const initials = initialsOf(profile?.name ?? "Portfolio");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0A0A0A",
          color: "#FAFAFA",
          fontSize: 16,
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        {initials}
        <span style={{ color: "#F43F5E" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
