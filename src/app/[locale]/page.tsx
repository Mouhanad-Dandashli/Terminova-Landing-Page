import { setRequestLocale } from "next-intl/server";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Contact } from "@/components/sections/contact/contact";
import { Hero } from "@/components/sections/hero/hero";
import { Process } from "@/components/sections/process/process";
import { Services } from "@/components/sections/services/services";
import { Showcase } from "@/components/sections/showcase/showcase";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { SelectedWork } from "@/components/sections/work/selected-work";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <SiteHeader />
      <main id="content">
        <Hero />
        <TechMarquee />
        <Showcase />
        <Services />
        <Process />
        {/*<SelectedWork />*/}
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
