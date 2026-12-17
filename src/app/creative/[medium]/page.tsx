import { collections } from "@/data/creative";
import { GalleryGrid } from "@/components/gallery";
export const dynamicParams = false;
export function generateStaticParams() {
  return collections.map((c) => ({ medium: c.slug }));
}

export default async function Gallery({
  params,
}: {
  params: Promise<{ medium: string }>;
}) {
  const { medium } = await params;
  const collection = collections.find((c) => c.slug === medium)!;
  return (
    <main className="sheet">
      <p className="section-tag micro">Creative / {collection.name}</p>
      <h1 className="display">{collection.title}</h1>
      <GalleryGrid files={collection.files} />
    </main>
  );
}
