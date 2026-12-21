import Link from "next/link";

export function Nav() {
  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-semibold">
          Nébula <span className="text-ink-soft">Notes</span>
        </Link>
        <ul className="flex gap-4 text-sm text-ink-soft">
          <li>
            <Link href="/">Inicio</Link>
          </li>
          <li>
            <Link href="/playbooks">Playbooks</Link>
          </li>
          <li>
            <Link href="/playbooks/onboarding-en-una-semana">Ejemplo</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}