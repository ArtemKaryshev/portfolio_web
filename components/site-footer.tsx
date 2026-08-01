import Link from "next/link";
import { CONTACTS } from "@/lib/data/contacts";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-text-secondary sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {year} Артем Карышев. Кибербезопасность.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {CONTACTS.slice(0, 4).map((c) => (
            <Link
              key={c.id}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="transition-colors hover:text-text-primary"
            >
              {c.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
