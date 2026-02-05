import Image from "next/image";
import Main from "./_components/main";
import Navbar from "./_components/navbar";
import Jobass from "./_components/jobass";
import JobOpening from "./_components/jobOpening";
import Services from "./_components/services";
import Footer from "./_components/footer";

export default function Home() {
  return (
    <div>
      <main>
        {/* <section className="min-w-screen min-h-screen rounded-b-[60px] bg-[url('/images/hero-mob.jpg')]  lg:bg-[url('/images/hero-bg.jpg')] bg-no-repeat bg-cover relative"> */}
        <section className="xl:min-h-screen rounded-b-[60px] bg-[url('/images/hero-mob.jpg')]  lg:bg-[url('/images/hero-bg.jpg')] bg-no-repeat bg-cover relative">
          <Navbar />
          <Main/>
            <Image src="/images/Union.png" alt="call" className='block w-40 md:w-45 lg:w-54.5 h-14 md:h-17 lg:h-18 absolute bottom-0 left-1/2 -translate-x-1/2' width={80} height={80} />
        </section>
        <div className="relative">
         <Image src="/images/logo2.png" alt="call" className='block w-27 h-27 absolute -top-15 left-1/2 -translate-x-1/2' width={80} height={80} />
         </div>
         <Jobass/>
         <JobOpening/>
         <Services/>
         <Footer/>
      </main>
      
    </div>
  );
}
