import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";
import About from "@/components/about";
import Appointment from "@/components/appointment";
import BackToTop from "@/components/back-to-top";
import BodyMap from "@/components/body-map";
import CallBar from "@/components/call-bar";
import Faq from "@/components/faq";
import Guides from "@/components/guides";
import Hero from "@/components/hero";
import Services from "@/components/services";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import Trust from "@/components/trust";
import Videos from "@/components/videos";

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);
  return (
    <>
      <SiteHeader dict={dict} locale={locale} />
      <main className="flex-1">
        <Hero dict={dict} />
        <BodyMap dict={dict} />
        <About dict={dict} />
        <Services dict={dict} />
        <Videos dict={dict} />
        <Guides dict={dict} />
        <Trust dict={dict} />
        <Faq dict={dict} />
        <Appointment dict={dict} />
      </main>
      <SiteFooter dict={dict} locale={locale} />
      <CallBar dict={dict} />
      <BackToTop label={dict.nav.toTop} />
    </>
  );
}
