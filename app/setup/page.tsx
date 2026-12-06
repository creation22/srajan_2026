import type { Metadata } from "next";
import ThoughtsBackLink from "@/components/ThoughtsBackLink";

export const metadata: Metadata = {
  title: "setup",
  description: "the desk, the screen, the machine, and everything i use daily",
  alternates: {
    canonical: "/setup",
  },
};

type GearItem = {
  category: string;
  href: string;
  note?: string;
};

const gear: GearItem[] = [
  {
    category: "mechanical chair",
    href: "https://link.amazon/B0i9jwu4r",
  },
  {
    category: "monitor",
    href: "https://link.amazon/B088NSiwa",
  },
  {
    category: "laptop",
    href: "https://link.amazon/B0dKc809G",
  },
  {
    category: "mechanical keyboard",
    href: "https://link.amazon/B01rS4bKQ",
  },
  {
    category: "whiteboard",
    href: "https://link.amazon/B09lh5Z3P",
  },
];

export default function SetupPage() {
  return (
    <main className="flex min-h-[calc(100dvh-5rem)] items-center py-10 sm:py-14">
      <section className="w-full">
        <div className="grid gap-10 sm:gap-12">
          <ThoughtsBackLink label="srajan" />

          <div className="grid gap-3">
            <h1 className="text-[2rem] leading-none font-semibold text-white">
              setup
            </h1>
            <p className="max-w-xl text-[0.95rem] leading-relaxed font-semibold text-white/72">
              the things i actually use every day
            </p>
          </div>

          <div className="grid gap-5 sm:gap-6">
            {gear.map((item, index) => (
              <div
                key={item.category}
                className="grid gap-2 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4"
              >
                <p className="text-[0.95rem] leading-none font-semibold text-white">
                  {String(index + 1).padStart(2, "0")}/
                </p>
                <div className="max-w-xl text-[0.95rem] leading-relaxed font-semibold text-white">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/35 underline-offset-4 transition hover:decoration-white"
                  >
                    {item.category}
                  </a>
                  {item.note ? (
                    <span className="text-white/72"> {item.note}</span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
