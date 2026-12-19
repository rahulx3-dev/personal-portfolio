import { PageContainer } from "@/components/layout/PageContainer";
import { siteConfig } from "@/data/site";

export default function HomePage() {
  const heading = siteConfig.name.trim() || "Personal Portfolio";
  const subtitle =
    siteConfig.tagline.trim() ||
    "Foundation layout is ready. Core pages and content sections will be added in the next checkpoint.";

  return (
    <PageContainer className="py-16">
      <section className="max-w-2xl space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {heading}
        </h1>
        <p className="text-base leading-7 text-muted-foreground">{subtitle}</p>
      </section>
    </PageContainer>
  );
}
