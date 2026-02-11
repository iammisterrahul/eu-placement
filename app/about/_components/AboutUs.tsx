import Image from 'next/image'
import React from 'react'

const AboutUs = () => {
    return (
        <section className='py-17 lg:py-25 2xl:py-30'>
            <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0">
                <div className='w-full flex items-center flex-col lg:flex-row gap-7.5 lg:gap-0'>
                    <div className='w-full lg:w-[40%]'>
                        <Image src="/images/aboutImg.png" alt="about" className='object-cover rounded-[30px] w-full lg:w-110 2xl:w-125 h-85 md:h-110 2xl:h-125 inline-block' width={100} height={100} />
                    </div>
                    <div className='w-full lg:w-[60%] lg:pl-15'>
                        <h4 className='text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5'>About Us</h4>
                        <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground'>Reliable Workforce Solutions Across Europe</h1>
                        <p className='text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal'>EU Placement is built on a reliable, conscientious, and transparent approach to both clients and employees. We believe that honesty, openness, and responsibility are essential in today’s labour market. Our work is guided by sincere cooperation and a commitment to supporting all parties involved in employment across Europe.</p>
                        <p className='text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal mt-2.5'>Our mission is to connect skilled professionals with trusted employers while ensuring fair treatment, clear processes, and long-term value for everyone involved.</p>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutUs