import { projects } from "@/data/projects";
import { Detail } from "@/components/work";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug)!;
}
export async function generateMetadata(props: Props) {
  return { title: (await project(props)).title };
}
export default async function Page(props: Props) {
  return <Detail work={await project(props)} />;
}
