import Link from "next/link";

export function StatusCard() {
  return (
    <aside className="w-full max-w-[340px]">
      <p>Card Label</p>
      <p>Card description text goes here.</p>

      <div className="flex items-center gap-4">
        <Link href="#contact">Button 1</Link>
        <Link href="https://github.com">Button 2</Link>
      </div>
    </aside>
  );
}