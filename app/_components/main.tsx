import React from 'react'
import Button from './ui/Button'
import Image from 'next/image'

const Main = () => {
  return (
    <section className='pt-6 md:pt-10 lg:pt-12 2xl:pt-24'>
      <div className="w-full container mx-auto px-4 lg:px-0 text-center">
        <h1 className='text-secondary text-[32px] md:text-[40px] 2xl:text-[56px] leading-8 md:leading-14 font-[300px] pb-1.5 2xl:pb-2'>Full-Time Employees</h1>
        <p className='text-secondary text-[16px] 2xl:text-[18px] font-normal leading-5 md:leading-normal pb-5 2xl:pb-7.5 max-w-195 mx-auto'>EU Placement helps businesses hire skilled and reliable workers while assisting candidates in securing legal full-time jobs across the Europe.</p>
        <Button>Consult Now</Button>
        <div className='flex flex-col xl:flex-row gap-1 items-center justify-center pt-6 2xl:pt-15 pb-18 md:pb-20 xl:pb-0'>
          <Image src="/images/hero-img1.png" alt="call" className='w-50 md:w-70 lg:w-120 2xl:w-152.5 h-28 md:h-48 lg:h-60 2xl:h-87.5 block' width={80} height={80} />
          <Image src="/images/hero-img2.png" alt="call" className='w-50 md:w-60 2xl:w-87.5 h-50 md:h-60 2xl:h-87.5 block' width={80} height={80} />
        </div>

      </div>
    </section>
  )
}

export default Main