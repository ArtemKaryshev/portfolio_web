import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/section";
import { ContactCard } from "@/components/contacts/contact-card";
import { CONTACTS } from "@/lib/data/contacts";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Telegram, email, и профили на профессиональных площадках."
};

export default function ContactsPage() {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-2xl">
        <SectionHeading
          eyebrow="Связь"
          title="Контакты"
          description="Самый быстрый способ связаться — Telegram или email."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CONTACTS.map((c) => (
            <ContactCard key={c.id} contact={c} />
          ))}
        </div>
      </Container>
    </section>
  );
}
