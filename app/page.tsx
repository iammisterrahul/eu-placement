import Image from "next/image";
import Main from "./_components/main";
import Navbar from "./_components/navbar";
import Jobass from "./_components/jobass";
import JobOpening from "./_components/jobOpening";
import Services from "./_components/services";
import Footer from "./_components/footer";
import Requirement from "./_components/requirement";
import Resume from "./_components/resume";
import Testimonials from "./_components/testimonials";
import Faq from "./_components/faq";
import SocialIcons from "./_components/socialIcons";

export default function Home() {
       const jobData = [
    {
      title: "Employee in a semi-finished products manufacturing",
      candidate: "Men, women, married couples up to 50 years old.",
      employment: "Umowa Zlecenia.",
      workLocation: "Koluszki (Województwo Łódzkie), Poland.",
      city: "Łódź, Poland."
    },
    {
      title: "Stone Fabricators",
      candidate: "Men, women, family couples up to 50 years old.",
      employment: "Umowa zlecenia.",
      workLocation: "Poland, Siedlce, Sokołowska 154.",
      city: "Poland, Łódź."
    }
  ]

  return (
    <div>
      <main>
        {/* <section className="min-w-screen min-h-screen rounded-b-[60px] bg-[url('/images/hero-mob.jpg')]  lg:bg-[url('/images/hero-bg.jpg')] bg-no-repeat bg-cover relative"> */}
        <section className="xl:min-h-screen rounded-b-[60px] bg-[url('/images/hero-mob.jpg')]  lg:bg-[url('/images/hero-bg.jpg')] bg-no-repeat bg-cover relative">
          <Navbar />
          <Main />
          <SocialIcons />
          <Image src="/images/Union.png" alt="call" className='block w-40 md:w-45 lg:w-54.5 h-14 md:h-17 lg:h-18 absolute bottom-0 left-1/2 -translate-x-1/2' width={80} height={80} />
        </section>
        <div className="relative">
          <Image src="/images/logo2.png" alt="call" className='block w-27 h-27 absolute -top-15 left-1/2 -translate-x-1/2 animate-spin [animation-duration:14s]' width={100} height={100} />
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
