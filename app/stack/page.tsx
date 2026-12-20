import type { Metadata } from "next";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Stack",
};

const stacks = [
  { category: "Category 1", items: ["Tool A", "Tool B", "Tool C"] },
  { category: "Category 2", items: ["Tool D", "Tool E"] },
  { category: "Category 3", items: ["Tool F", "Tool G", "Tool H"] },
];

export default function StackPage() {
  return (
    <main className="min-h-screen flex flex-col px-6 py-8 md:px-14 md:py-10">
      <Header />

      <section className="flex flex-1 flex-col gap-12 py-20">
        <div className="max-w-2xl">
          <p>Stack</p>
          <h1>Tools &amp; Skills</h1>
          <p>Description text goes here.</p>
        </div>

        <ul className="flex flex-col gap-8">
          {stacks.map((stack) => (
            <li key={stack.category} className="flex flex-col gap-3 md:flex-row md:gap-10">
              <span className="w-40 text-blue02">{stack.category}</span>
              <ul className="flex flex-wrap gap-2">
                {stack.items.map((item) => (
                  <li key={item} className="rounded-full border border-blue01/40 px-3 py-1">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
