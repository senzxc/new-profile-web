import type { Metadata } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/space-grotesk";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Navigation } from "@/components/navigation";

export const metadata: Metadata = {
  title: {
    default: "Deva Eka Satrio — Senza Serizawa",
    template: "%s — Deva Eka Satrio",
  },
  description:
    "Developer by profession. Editor by passion. Projects, graphic design and video edits by Deva Eka Satrio, also known as Senza Serizawa.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navigation>{children}</Navigation>
      </body>
    </html>
  );
}
