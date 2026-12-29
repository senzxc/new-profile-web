import type { Metadata } from "next";
import { NotFoundStage } from "@/components/not-found-stage";

export const metadata: Metadata = {
  title: "404 — Signal Lost",
};

export default function NotFound() {
  return <NotFoundStage />;
}
