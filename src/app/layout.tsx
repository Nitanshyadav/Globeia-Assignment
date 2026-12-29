import "./globals.css";

export const metadata = { title: "PaperTrail" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <a href="/" className="back">← Home</a>
        </nav>
        {children}
      </body>
    </html>
  );
}