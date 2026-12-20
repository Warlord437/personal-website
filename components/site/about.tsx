import { timeline } from "@/lib/content";

import { SectionHeading } from "./section-heading";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-h"
      className="border-t border-line py-[clamp(56px,8vw,96px)]"
    >
      <div className="flex flex-wrap gap-x-16 gap-y-8">
        <div className="min-w-0 flex-[1_1_300px]">
          <SectionHeading id="about-h">About me</SectionHeading>
          <p className="mt-5 text-body">
            I grew up in Kolkata and studied computer science at VIT. I wrote backend code at
            Spinny, studied global management and data science at Thunderbird, and built AI
            products for clients. Watching small agent errors travel down a chain of agents led
            me to the question I now study full time.
          </p>
        </div>
        <ol className="m-0 min-w-0 flex-[2_1_520px] list-none p-0">
          {timeline.map((item) => (
            <li
              key={item.role}
              className="flex flex-wrap gap-x-6 gap-y-1 border-b border-line py-4 last:border-b-0"
            >
              <span className="flex-[0_0_132px] text-base text-quiet">{item.period}</span>
              <span className="flex-[1_1_280px]">
                <strong className="font-bold">{item.role}</strong>
                <br />
                <span className="text-base text-quiet">{item.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
