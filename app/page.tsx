import { ContactFooter } from "@/components/site/contact-footer";
import { Hero } from "@/components/site/hero";
import { PageEffects } from "@/components/site/page-effects";
import { Projects } from "@/components/site/projects";
import { Research } from "@/components/site/research";
import { SiteNav } from "@/components/site/site-nav";
import { Story } from "@/components/site/story";
import { Writing } from "@/components/site/writing";

export default function HomePage() {
  return (
    <>
      <div className="mx-auto max-w-page px-[clamp(20px,5vw,56px)]">
        <SiteNav />
        <main>
          <Hero />
          <Story />
          <Research />
          <Projects />
          <Writing />
        </main>
      </div>
      <ContactFooter />
      <PageEffects />
    </>
  );
}
