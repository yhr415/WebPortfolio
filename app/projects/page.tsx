import type { Metadata } from "next";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Projects",
};

const projects = [
  { title: "Project 1", year: "2026", role: "Role", description: "Project description goes here." },
  { title: "Project 2", year: "2025", role: "Role", description: "Project description goes here." },
  { title: "Project 3", year: "2024", role: "Role", description: "Project description goes here." },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen flex flex-col px-6 py-8 md:px-14 md:py-10">
      <Header />

      <section className="flex flex-1 flex-col gap-12 py-20">
        <div className="max-w-2xl">
          <p>Projects</p>
          <h1>Selected Work</h1>
          <p>Description text goes here.</p>
        </div>

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.title} className="flex flex-col gap-2 rounded-lg border border-blue01/30 p-6">
              <span className="text-blue02">
                {project.year} · {project.role}
              </span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
