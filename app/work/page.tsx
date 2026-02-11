import React from 'react'
import Navbar from '../_components/navbar'
import SocialIcons from '../_components/socialIcons'
import WorkSec from './_components/workSec'
import EmployeeBenefits from './_components/employeeBenefits'
import JobOpening from '../_components/jobOpening'
import Faq from '../_components/faq'
import Footer from '../_components/footer'

const Work = () => {
  return (
     <main>
            <section className="min-h-screen rounded-b-[60px] bg-[url('/images/workMobBg.png')]  xl:bg-[url('/images/workBg.png')] bg-no-repeat bg-cover relative">
                <Navbar />
                <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[32px] md:text-[50px] 2xl:text-[56px] text-white font-light leading-8 md:leading-12.5 2xl:leading-14">Work</h1>
                <SocialIcons />
            </section>
            <WorkSec/>
            <EmployeeBenefits/>
            <JobOpening/>
            <Faq/>
            <Footer/>
            </main>
  )
}

export default Work