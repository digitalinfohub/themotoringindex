import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Content desk — The Motoring Index",
  },
  description: "Internal editorial drafting workspace for The Motoring Index.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
