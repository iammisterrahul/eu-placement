import { getRecentApprovedJobs } from "@/lib/actions/jobs";
import type { Metadata } from "next";
import Image from "next/image";
import Faq from "./_components/faq";
import Footer from "./_components/footer";
import Jobass from "./_components/jobass";
import JobOpening from "./_components/jobOpening";
import Main from "./_components/main";
import Navbar from "./_components/navbar";
import Requirement from "./_components/requirement";
import Resume from "./_components/resume";
import Services from "./_components/services";
import SocialIcons from "./_components/socialIcons";
import Testimonials from "./_components/testimonials";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "EU Placement | Full-Time Jobs in Europe for Skilled Workers",
  description:
    "EU Placement helps businesses hire skilled and reliable workers while assisting candidates in securing legal full-time jobs across Europe. Submit your resume or post hiring requirements today.",
  openGraph: {
    title: "EU Placement | Full-Time Jobs in Europe",
    description:
      "Hire skilled workers or find legal full-time jobs across Europe with EU Placement.",
    url: "https://euplacement.com",
  },
};

export default async function Home() {
  const jobData = await getRecentApprovedJobs(2);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "EU Placement",
            url: "https://euplacement.com",
            logo: "https://euplacement.com/images/Logo.png",
            description:
              "EU Placement helps businesses hire skilled workers and assists candidates in securing legal full-time jobs across Europe.",
            address: {
              "@type": "PostalAddress",
              streetAddress: "124, City Road",
              addressLocality: "London",
              postalCode: "EC1V 2NX",
              addressCountry: "GB",
            },
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+44-7476-686073",
              contactType: "customer service",
              email: "info@euplacement.com",
            },
          }),
        }}
      />
      <main>
        {/* <section className="min-w-screen min-h-screen rounded-b-[60px] bg-[url('/images/hero-mob.jpg')]  lg:bg-[url('/images/hero-bg.jpg')] bg-no-repeat bg-cover relative"> */}
        <section className="xl:min-h-screen rounded-b-[60px] bg-[url('/images/hero-mob.jpg')]  lg:bg-[url('/images/hero-bg.jpg')] bg-no-repeat bg-cover relative">
          <Navbar />
          <Main />
          <SocialIcons />
          <Image src="/images/Union.png" alt="call" className='block w-40 md:w-45 lg:w-54.5 h-14 md:h-17 lg:h-18 absolute bottom-0 left-1/2 -translate-x-1/2' width={80} height={80} />
        </section>
        <div className="relative">
          <Image src="/images/down.png" alt="call" className='block w-27 h-27 absolute -top-15 left-1/2 -translate-x-1/2 animate-spin [animation-duration:14s]' width={100} height={100} />
          <svg xmlns="http://www.w3.org/2000/svg" width="29" height="50" viewBox="0 0 29 50" fill="none" className="absolute -top-8 left-1/2 -translate-x-1/2">
            <path d="M0.174289 32.5976C0.174289 32.5976 14.4743 37.9098 14.4743 49.5C14.4743 37.9098 28.7743 32.5976 28.7743 32.5976M14.4743 48.2927L14.4743 -6.25073e-07" stroke="#566BFC" />
          </svg>
        </div>
        <div className="relative">
          <Image src="/images/blur1.png" alt="blur" className='block w-100 h-100 absolute top-1/2 -translate-y-1/2 right-0' width={100} height={100} />
          <Jobass />
          <Requirement />
        </div>
        <div className="relative">
          <Image src="/images/blur2.png" alt="blur" className='block w-100 h-100 absolute top-1/2 -translate-y-1/2 left-0' width={100} height={100} />
          <Resume />
          <JobOpening jobData={jobData}/>
        </div>
        <div className="relative">
          <Image src="/images/blur1.png" alt="blur" className='block w-100 h-100 absolute top-1/2 -translate-y-1/2 right-0' width={100} height={100} />
          <Services />
          <Testimonials />
        </div>
        <div className="relative">
          <Image src="/images/blur2.png" alt="blur" className='block w-100 h-100 absolute top-1/2 -translate-y-1/2 left-0' width={100} height={100} />
          <Faq />
          <Footer />
        </div>
      </main>

    </div>
  );
}
