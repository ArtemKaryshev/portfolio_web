import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 font-display text-2xl font-semibold text-text-primary">
        Страница не найдена
      </h1>
      <p className="mt-2 max-w-sm text-sm text-text-secondary">
        Возможно, ссылка устарела или страница была перемещена.
      </p>
      <Link href="/" className={buttonStyles("primary", "md", "mt-6")}>
        На главную
      </Link>
    </Container>
  );
}
