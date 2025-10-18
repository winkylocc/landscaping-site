import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "GreenLeaf Landscaping — Chicago",
  description: "Local landscaping and lawn care. Mowing, cleanups, mulch, sod, hardscaping. Free quotes.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "GreenLeaf Landscaping — Chicago",
    description: "Local landscaping and lawn care. Mowing, cleanups, mulch, sod, hardscaping.",
    url: "https://example.com",
    siteName: "GreenLeaf Landscaping",
    locale: "en_US",
    type: "website",
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
