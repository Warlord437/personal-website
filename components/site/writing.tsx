import { writing } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export function Writing() {
  return (
    <section aria-labelledby="writing-h" className="border-t border-line py-[clamp(48px,7vw,80px)]">
      <div className="flex flex-wrap gap-x-16 gap-y-6">
        <div className="flex-[1_1_260px]">
          <h2 id="writing-h" className="text-[28px] font-extrabold">
            Writing
          </h2>
          <p className="mt-2.5 text-base text-quiet">
            Product teardowns on Substack.{" "}
            <a
              href={siteConfig.links.substack}
              target="_blank"
              rel="noreferrer"
              className="text-cobalt underline underline-offset-[3px] hover:text-cobalt-dark"
            >
              All posts
            </a>
          </p>
        </div>
        <ul className="m-0 flex-[2_1_520px] list-none p-0">
          {writing.map((post) => (
            <li
              key={post.href}
              className="flex flex-wrap gap-x-6 gap-y-0.5 border-b border-line py-3 last:border-b-0"
            >
              <span className="flex-[0_0_120px] text-base text-quiet">{post.date}</span>
              <a
                href={post.href}
                target="_blank"
                rel="noreferrer"
                className="flex-[1_1_300px] text-cobalt underline underline-offset-[3px] hover:text-cobalt-dark"
              >
                {post.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
