import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "SHOPNOSHIRI ACADEMY | Learn Beyond Limits",
  description: "শিখুন, এগিয়ে যান — SHOPNOSHIRI ACADEMY",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="bn"><body>{children}</body></html>;
}
