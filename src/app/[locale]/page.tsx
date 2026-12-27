import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";
import About from "@/components/about";
import Appointment from "@/components/appointment";
import Faq from "@/components/faq";
import HealthTips from "@/components/health-tips";
import Hero from "@/components/hero";
import PatientStories from "@/components/patient-stories";
import Services from "@/components/services";
import TreatedPatients from "@/components/treated-patients";
import TreatmentJourney from "@/components/treatment-journey";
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
    <main className="flex-1">
      <Hero dict={dict} />
      <Services dict={dict} locale={locale} />
      <About dict={dict} locale={locale} />
      <TreatedPatients dict={dict} locale={locale} />
      <TreatmentJourney dict={dict} />
      <PatientStories dict={dict} />
      <Videos dict={dict} />
      <HealthTips dict={dict} locale={locale} />
      <Faq dict={dict} />
      <Appointment dict={dict} locale={locale} />
    </main>
  );
}
