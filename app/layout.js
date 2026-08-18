import "./globals.css";

export const metadata = {
  title: "Our Story ❤️",
  description: "A special birthday surprise",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}