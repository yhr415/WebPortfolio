import type { Metadata } from "next";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "About",
};

const timeline = [
  { period: "2026 –", title: "Title", description: "Description goes here." },
  { period: "2024 – 2026", title: "Title", description: "Description goes here." },
  { period: "2020 – 2024", title: "Title", description: "Description goes here." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen flex flex-col px-6 py-8 md:px-14 md:py-10">
      <Header />

      <section className="flex flex-1 flex-col gap-12 py-20">
        <div className="max-w-2xl">
          <p>About</p>
          <h1>About Me</h1>
          <p>Introduction text goes here.</p>
        </div>

        <ul className="flex flex-col gap-6">
          {timeline.map((item) => (
            <li key={item.period} className="flex flex-col gap-1 md:flex-row md:gap-10">
              <span className="w-40 text-blue02">{item.period}</span>
              <div>
                <p>{item.title}</p>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
