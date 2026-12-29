import "./globals.css";

export const metadata = { title: "PaperTrail" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <a href="/orders">Orders</a>
          <a href="/today">Today&apos;s 10</a>
          <a href="/status">Customer status</a>
        </nav>
        {children}
      </body>
    </html>
  );
}