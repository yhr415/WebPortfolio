import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Contact",
};

const contacts = [
  { label: "Email", value: "your@email.com", href: "mailto:your@email.com" },
  { label: "GitHub", value: "github.com/username", href: "https://github.com/username" },
  { label: "LinkedIn", value: "linkedin.com/in/username", href: "https://linkedin.com/in/username" },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col px-6 py-8 md:px-14 md:py-10">
      <Header />

      <section className="flex flex-1 flex-col justify-center gap-12 py-20">
        <div className="max-w-2xl">
          <p>Contact</p>
          <h1>Let&apos;s work together</h1>
          <p>Description text goes here.</p>
        </div>

        <ul className="flex flex-col gap-6">
          {contacts.map((item) => (
            <li key={item.label} className="flex flex-col gap-1 md:flex-row md:gap-10">
              <span className="w-32 text-blue02">{item.label}</span>
              <Link
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="hover:text-blue01"
              >
                {item.value}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
