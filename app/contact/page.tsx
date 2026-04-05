import type { Metadata } from "next";
import Footer from '../_components/footer';
import Navbar from '../_components/navbar';
import SocialIcons from '../_components/socialIcons';
import ContactForm from './_components/contactForm';

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with EU Placement for job opportunities, hiring requirements, work permits, and recruitment support across Europe.",
  openGraph: {
    title: "Contact EU Placement",
    description:
      "Reach out for job opportunities and recruitment support in Europe.",
    url: "https://euplacement.com/contact",
  },
};

const ContactUs = () => {
  return (
     <main>
            <section className="min-h-screen rounded-b-[60px] bg-[url('/images/contactMobBg.png')]  xl:bg-[url('/images/contactBg.png')] bg-no-repeat bg-cover relative">
                <Navbar />
                <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[32px] md:text-[50px] 2xl:text-[56px] text-white font-light leading-8 md:leading-12.5 2xl:leading-14">Contact Us</h1>
                <SocialIcons />
            </section>
           <ContactForm/>
            <Footer />
        </main>
  )
}

export default ContactUs