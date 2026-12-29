import type { Metadata } from "next";
import Header from "@/components/sections/header";
import { Github, Instagram, Linkedin, Mail, Package } from "lucide-react";

export const metadata: Metadata = {
  title: "Connect",
  description: "Contact Lethabo Scofield about AI research, engineering, and project collaborations. Find email and professional profiles.",
  alternates: { canonical: "/connect" },
};

const contactLinks = [
  { label: "scofield@olyxee.com", href: "mailto:scofield@olyxee.com", Icon: Mail },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lethabo-scofield-17b37a257/", Icon: Linkedin },
  { label: "GitHub", href: "https://github.com/Lethabo-Scofield", Icon: Github },
  { label: "PyPI", href: "https://pypi.org/user/Lethabo-Scofield/", Icon: Package },
  { label: "Instagram · @lethabo_scofield", href: "https://www.instagram.com/lethabo_scofield/", Icon: Instagram },
];

export default function ConnectPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">Connect</h1>
        <p className="text-lg leading-relaxed mb-10">
          Get in touch to discuss research, collaborate on a project, or ask about work featured on this site.
        </p>

        <ul className="space-y-6 list-none">
          {contactLinks.map(({ label, href, Icon }) => (
            <li key={href}>
              <a
                href={href}
                className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
              >
                <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span className="text-lg font-medium break-all sm:break-normal">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
