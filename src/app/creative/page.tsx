import { PageLink } from "@/components/navigation";
import { Media } from "@/components/media";
import { collections } from "@/data/creative";
export const metadata = { title: "Creative" };

export default function Creative() {
  return (
    <main className="sheet">
      <p className="section-tag micro">03 / 作品集</p>
      <h1 className="display">Creative</h1>
      <div className="creative">
        {collections.map(({ slug, title, files }) => (
          <PageLink key={slug} label={title} href={"/creative/" + slug}>
            <Media src={files[0]} />
          </PageLink>
        ))}
      </div>
    </main>
  );
}
