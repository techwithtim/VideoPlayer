import type { Metadata } from "next";
import "@/styles/globals.css";
import "@/styles/layout.css";
import ImageKitProvider from "@/components/providers/ImageKitProvider";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Next.js Video Player | ImageKit",
  description: "Video player built with Next.js and ImageKit",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ImageKitProvider>
          <nav className="nav">
            <div className="nav-container">
              <Link href="/" className="nav-logo">
                VideoPlayer
              </Link>
              <div className="nav-links">
                <Link href="/" className="nav-link">
                  Library
                </Link>
                <Link href="/upload" className="nav-button">
                  Upload
                </Link>
              </div>
            </div>
          </nav>
          <main className="main">{children}</main>
        </ImageKitProvider>
      </body>
    </html>
  );
}
