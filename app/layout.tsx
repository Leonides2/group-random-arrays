import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import App from "./app";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});


export const metadata: Metadata = {
  title: "Group Random Arrays",
  description: "Group random arrays",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${montserrat.variable} min-h-screen antialiased`}>
      <body className="min-h-screen w-full flex flex-col overflow-x-hidden">
        <App>{children}</App>
      </body>
    </html>
  );
}
