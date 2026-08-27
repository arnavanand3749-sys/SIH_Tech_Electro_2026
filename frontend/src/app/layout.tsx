import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { DemoPanel } from "@/components/demo/demo-panel";

export const metadata: Metadata = {
  title: "GovConnect",
  description: "Government Interoperability Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AuthProvider>
          {children}
          <DemoPanel />
        </AuthProvider>
      </body>
    </html>
  );
}
