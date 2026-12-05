import { asc, desc } from "drizzle-orm";
import PageBreadcrumb from "@/components/page-breadcrumb";
import HeaderSection from "@/app/_components/information/header-section";
import HeroSection from "@/app/_components/information/hero-section";
import FacilitySection from "@/app/_components/information/facility-section";
import RegistrationSection from "@/app/_components/information/registration-section";
import ContactSection from "@/app/_components/information/contact-section";
import { db } from "@/server/db";
import {
  heroSection,
  facilitySettings,
  schoolFacilities,
  registrationSettings,
  registrationSteps,
  contactSettings,
} from "@/server/db/schema";

export const dynamic = "force-dynamic";

export default async function Information() {
  const [
    heroRows,
    facSettingsRows,
    facilities,
    regSettingsRows,
    regSteps,
    contactRows,
  ] = await Promise.all([
      db.select().from(heroSection).limit(1),
      db.select().from(facilitySettings).limit(1),
      db
        .select()
        .from(schoolFacilities)
        .orderBy(desc(schoolFacilities.createdAt)),
      db.select().from(registrationSettings).limit(1),
      db.select().from(registrationSteps).orderBy(asc(registrationSteps.order)),
      db.select().from(contactSettings).limit(1),
    ]);

  return (
    <div className="min-h-[88vh] space-y-6 pb-10">
      <PageBreadcrumb
        items={[
          {
            title: "Kelola Informasi Website",
            href: "/dashboard/information",
          },
        ]}
      />
      <HeaderSection />
      <HeroSection initialData={heroRows[0] ?? null} />
      <FacilitySection
        initialSubtitle={facSettingsRows[0]?.subtitle ?? ""}
        initialFacilities={facilities}
      />
      <RegistrationSection
        initialData={{
          pamphletUrl: regSettingsRows[0]?.pamphletUrl ?? "",
          formUrl: regSettingsRows[0]?.formUrl ?? "",
          steps: regSteps,
        }}
      />
      <ContactSection initialData={contactRows[0] ?? null} />
    </div>
  );
}