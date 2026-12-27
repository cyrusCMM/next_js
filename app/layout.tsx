import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio | GOMYCODE Checkpoint",
  description: "A personal portfolio website built with Next.js App Router.",
};

// Layout is shared by all pages. It is a Server Component by default.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="siteHeader">
          <div className="container navRow">
            <Link href="/" className="brand">CM<span>.</span> Portfolio</Link>
            <nav className="navLinks" aria-label="Main navigation">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer"><div className="container">Built with Next.js, TypeScript and CSS Modules · GOMYCODE Checkpoint</div></footer>
      </body>
    </html>
  );
}
