import { SectionTitle } from "@/components/section-title";
import { CreativeLinks } from "@/components/media";
export const metadata = { title: "Creative" };

export default function Creative() {
  return (
    <main className="sheet">
      <SectionTitle name="creative" />
      <h1 className="display">Creative</h1>
      <CreativeLinks />
    </main>
  );
}
