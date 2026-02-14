import React from 'react'
import Navbar from '../_components/navbar'
import SocialIcons from '../_components/socialIcons'
import WorkSec from './_components/workSec'
import EmployeeBenefits from './_components/employeeBenefits'
import JobOpening from '../_components/jobOpening'
import Faq from '../_components/faq'
import Footer from '../_components/footer'
import Image from 'next/image'

const Work = () => {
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
    <main>
      <section className="min-h-screen rounded-b-[60px] bg-[url('/images/workMobBg.png')]  xl:bg-[url('/images/workBg.png')] bg-no-repeat bg-cover relative">
        <Navbar />
        <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[32px] md:text-[50px] 2xl:text-[56px] text-white font-light leading-8 md:leading-12.5 2xl:leading-14">Work</h1>
        <SocialIcons />
      </section>
      <WorkSec />
      <div className="relative">
        <Image src="/images/blur1.png" alt="blur" className='block w-100 h-100 absolute top-1/2 -translate-y-1/2 right-0' width={100} height={100} />
        <EmployeeBenefits />
        <JobOpening jobData={jobData}/>
      </div>
      <div className="relative">
        <Image src="/images/blur2.png" alt="blur" className='block w-100 h-100 absolute top-1/2 -translate-y-1/2 left-0' width={100} height={100} />
        <Faq />
      </div>
      <Footer />
    </main>
  )
}

export default Work