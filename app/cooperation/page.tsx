import type { Metadata } from "next";
import Footer from '../_components/footer';
import Navbar from '../_components/navbar';
import SocialIcons from '../_components/socialIcons';
import CooperationSec from './_components/cooperation';

export const metadata: Metadata = {
  title: "Cooperation",
  description:
    "Partner with EU Placement for recruitment cooperation and staffing solutions across Europe.",
  openGraph: {
    title: "Cooperation | EU Placement",
    description:
      "Recruitment cooperation and staffing partnerships in Europe.",
    url: "https://euplacement.com/cooperation",
  },
};

const Cooperation = () => {
    return (
        <main>
            <section className="min-h-screen rounded-b-[60px] bg-[url('/images/cooperationMobBg.png')]  xl:bg-[url('/images/cooperationBg.png')] bg-no-repeat bg-cover relative">
                <Navbar />
                <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[32px] md:text-[50px] 2xl:text-[56px] text-white font-light leading-8 md:leading-12.5 2xl:leading-14">Cooperation</h1>
                <SocialIcons />
            </section>
            <CooperationSec/>
            <Footer/>
        </main>
    )
}

export default Cooperation