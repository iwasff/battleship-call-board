import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = `${protocol}://${host}/og.png`;

  return {
    title: "海战棋 · 通话棋盘",
    description: "和朋友边通话边摆阵、报坐标、记录命中结果的双人海战棋盘。",
    manifest: "/manifest.webmanifest",
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
      title: "海战棋",
    },
    openGraph: {
      type: "website",
      locale: "zh_CN",
      title: "海战棋 · 通话棋盘",
      description: "报坐标，记命中，边聊边玩。",
      images: [{ url: imageUrl, width: 1733, height: 909, alt: "海战棋通话棋盘" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "海战棋 · 通话棋盘",
      description: "报坐标，记命中，边聊边玩。",
      images: [imageUrl],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#071521",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
