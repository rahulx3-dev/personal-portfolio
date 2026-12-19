import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { ContactForm } from "@/components/sections/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: siteConfig.name.trim()
    ? `Contact | ${siteConfig.name}`
    : "Contact | Personal Portfolio",
  description:
    "Get in touch for collaborations, technical discussions, or opportunities.",
};

export default function ContactPage() {
  const email = siteConfig.email.trim();
  const hasDirectContact = Boolean(email || siteConfig.socialLinks.length > 0);

  return (
    <PageContainer className="space-y-12 py-12 sm:py-16">
      <header className="max-w-2xl space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Contact
        </h1>
        <p className="text-base text-muted-foreground">
          Reach out for project collaborations, opportunities, or technical
          discussions.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <SectionHeading title="Send a Message" />
          <ContactForm recipientEmail={email} />
        </div>

        <aside className="space-y-4">
          <SectionHeading title="Direct Channels" />
          {hasDirectContact ? (
            <div className="space-y-4 rounded-lg border border-border bg-surface p-5 text-sm">
              {email && (
                <div className="space-y-1">
                  <p className="font-medium text-foreground">Email</p>
                  <a
                    href={`mailto:${email}`}
                    className="block break-all text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    {email}
                  </a>
                </div>
              )}

              {siteConfig.socialLinks.length > 0 && (
                <div className="space-y-2">
                  <p className="font-medium text-foreground">Profiles</p>
                  <ul className="space-y-1.5">
                    {siteConfig.socialLinks.map((social) => (
                      <li key={social.href}>
                        <a
                          href={social.href}
                          target={
                            social.platform === "email" ? undefined : "_blank"
                          }
                          rel={
                            social.platform === "email"
                              ? undefined
                              : "noopener noreferrer"
                          }
                          className="text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-surface p-5 text-sm text-muted-foreground">
              Direct email and social profile links will appear here once added
              to the site configuration.
            </div>
          )}
        </aside>
      </div>
    </PageContainer>
  );
}
