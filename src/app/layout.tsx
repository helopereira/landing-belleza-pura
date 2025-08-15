import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Belleza Pura",
  description: "Sustentabilidade, inovação e beleza.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link href="https://fonts.googleapis.com/css2?family=Kalnia:wght@100..700&display=swap" rel="stylesheet"/>
        <link href="https://fonts.googleapis.com/css2?family=Kalnia:wght@100..700&family=Parkinsans:wght@300..800&display=swap" rel="stylesheet"/>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"/>
      </head>
      <body> {children} </body>
    </html>
  );
}
