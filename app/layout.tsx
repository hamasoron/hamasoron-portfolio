import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cloud Engineer Portfolio | AWS × Terraform × CI/CD",
  description: "クラウドエンジニア・SREのポートフォリオ。AWS、Terraform、GitHub Actions、ECS、RDSなどを活用したインフラ設計・構築・運用自動化の実績をご紹介します。",
  keywords: ["AWS", "Terraform", "GitHub Actions", "クラウドエンジニア", "SRE", "インフラエンジニア", "DevOps", "IaC", "CI/CD"],
  authors: [{ name: "Cloud Engineer" }],
  openGraph: {
    title: "Cloud Engineer Portfolio",
    description: "AWS × Terraform × CI/CD - クラウドインフラエンジニアのポートフォリオ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('scrollRestoration' in history) {
                history.scrollRestoration = 'manual';
              }
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
