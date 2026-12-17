import { collections } from "@/data/creative";
import { Media } from "@/components/media";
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
      <div className="gallery">
        {collection.files.map((src) =>
          medium === "gfx" ? (
            <a key={src} href={src} target="_blank" rel="noopener">
              <Media src={src} controls />
            </a>
          ) : (
            <Media key={src} src={src} controls />
          ),
        )}
      </div>
    </main>
  );
}
