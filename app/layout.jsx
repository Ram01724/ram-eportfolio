import "./globals.css";
import Nav from "@/components/Nav";
import { ram } from "@/data/ram";

export const metadata = {
  title: ram.shortName,
  description: `${ram.name} — ${ram.title}. BSIT at Jose Rizal University, graduating 2027. Certified IT Specialist in Databases. Open for OJT, remote or onsite in ${ram.location}.`,
  openGraph: {
    title: `${ram.name} — ${ram.title}`,
    description:
      "He designs the screens, plans the tables, then tries to break it before anyone else can. Open for OJT in Metro Manila.",
    type: "profile",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,600&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <footer className="shell foot">
          <div>© 2026 {ram.name} · {ram.title}</div>
          <div>Open for OJT · Remote or onsite, {ram.location}</div>
        </footer>
      </body>
    </html>
  );
}
