import { About } from "@/components/site/about";
import { ContactFooter } from "@/components/site/contact-footer";
import { Hero } from "@/components/site/hero";
import { Projects } from "@/components/site/projects";
import { Research } from "@/components/site/research";
import { SiteNav } from "@/components/site/site-nav";
import { Writing } from "@/components/site/writing";

export default function HomePage() {
  return (
    <>
      <div className="mx-auto max-w-page px-[clamp(20px,5vw,56px)]">
        <SiteNav />
        <main>
          <Hero />
          <About />
          <Research />
          <Projects />
          <Writing />
        </main>
      </div>
      <ContactFooter />
    </>
  );
}
