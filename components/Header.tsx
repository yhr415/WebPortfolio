import Link from "next/link";

export function Header() {
  return (
    <header className="flex items-center justify-between">
      <Link href="/">Logo</Link>

      <nav className="hidden md:flex items-center gap-8">
        <Link href="/projects">Projects</Link>
        <Link href="/stack">Stack</Link>
        <Link href="/about">About</Link>
      </nav>

      <Link href="/contact">Contact</Link>
    </header>
  );
}