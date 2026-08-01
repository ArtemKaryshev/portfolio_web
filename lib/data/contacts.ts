export interface Contact {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: "telegram" | "mail" | "github" | "htb";
}

export const CONTACTS: Contact[] = [
  {
    id: "telegram",
    label: "Telegram",
    value: "@KA_Igorevich",
    href: "https://t.me/KA_Igorevich",
    icon: "telegram"
  },
  {
    id: "email",
    label: "Email",
    value: "artemkaryshev2808@gmail.com",
    href: "mailto:artemkaryshev2808@gmail.com",
    icon: "mail"
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/ArtemKaryshev",
    href: "https://github.com/ArtemKaryshev",
    icon: "github"
  },
  {
    id: "htb",
    label: "Hack The Box",
    value: "PhantomAss1",
    href: "https://app.hackthebox.com/users/1524079?profile-top-tab=machines&ownership-period=1M&profile-bottom-tab=prolabs",
    icon: "htb"
  }
];
