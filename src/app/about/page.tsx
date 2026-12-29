import { Portrait } from "@/components/portrait";
import { SectionTitle } from "@/components/section-title";
import { TechStack } from "@/components/tech-stack";
import { PageLink } from "@/components/navigation";

export const metadata = { title: "About me" };

export default function About() {
  return (
    <main className="sheet">
      <SectionTitle name="about" />
      <h1 className="display">About me</h1>
      <Portrait />
      <h2 className="intro">
        I’m Deva Eka Satrio, also known as <em>Senza Serizawa.</em>
      </h2>
      <div className="bio">
        <p>
          I’m a developer with a particular interest in web and application
          development. My fascination with design started when I built my first
          website and began learning CSS. I found myself spending hours
          experimenting with layouts, colors, and typography, curious about how
          even the smallest changes could influence the way a website felt.
        </p>
        <p>
          That curiosity continues to shape how I approach development today. I
          enjoy working on both the visual and technical aspects of an
          application, from designing its interface to understanding how
          everything works behind the scenes.
        </p>
        <p>
          Currently in my seventh semester of university, I’m completing an
          internship at PT Asuransi Jiwa Syariah Bumiputera. It has given me the
          opportunity to explore mobile application development, work with
          Oracle Database for the first time, and develop a deeper understanding
          of Flutter through my work on{" "}
          <PageLink
            label="Agent Intelligence Tracker"
            href="/projects/agent-intelligence-tracker"
            className="inline-link"
          />
          .
        </p>
        <p>
          Outside of development, I have a passion for visual editing. I enjoy
          creating graphic compositions and anime music videos, experimenting
          with timing, motion, and visual storytelling. I’ve also explored
          augmented reality camera development with Unity, 3D motion tracking in
          Blender, and character animation with Live2D.
        </p>
        <p>
          I’m still discovering where these different interests might take me.
          What keeps me motivated is the opportunity to learn something
          unfamiliar and turn that knowledge into something I can build, share,
          and be proud of.
        </p>
      </div>
      <SectionTitle name="stack" space />
      <TechStack />
      <PageLink href="/projects" label="Projects" className="big-link" />
    </main>
  );
}
