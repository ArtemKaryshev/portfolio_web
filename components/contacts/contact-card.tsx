"use client";

import { useState } from "react";
import {
  Send,
  Mail,
  Phone,
  Github,
  Linkedin,
  ExternalLink,
  Copy,
  Check
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Contact } from "@/lib/data/contacts";

const ICONS: Record<Contact["icon"], React.ComponentType<{ size?: number }>> = {
  telegram: Send,
  mail: Mail,
  phone: Phone,
  github: Github,
  linkedin: Linkedin,
  htb: ExternalLink,
  portswigger: ExternalLink,
  hh: ExternalLink
};

export function ContactCard({ contact }: { contact: Contact }) {
  const [copied, setCopied] = useState(false);
  const Icon = ICONS[contact.icon];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard недоступен — молча игнорируем, ссылка всё равно кликабельна
    }
  };

  return (
    <Card className="flex items-center justify-between gap-3 p-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-accent/10 text-accent">
          <Icon size={17} />
        </div>
        <div>
          <p className="text-sm font-medium text-text-primary">{contact.label}</p>
          <a
            href={contact.href}
            target={contact.href.startsWith("http") ? "_blank" : undefined}
            rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="font-mono text-xs text-text-secondary hover:text-accent"
          >
            {contact.value}
          </a>
        </div>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Скопировать ${contact.label}`}
        className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:text-accent"
      >
        {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
      </button>
    </Card>
  );
}
