import Image from 'next/image'
import React from 'react'

const OurPeople = () => {
    return (
        <section className='pt-17 lg:pt-25 2xl:pt-30'>
            <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0">
                <div className='w-full flex items-center flex-col lg:flex-row gap-7.5 lg:gap-0'>
                    <div className='w-full lg:w-[40%]'>
                        <Image src="/images/ourPeopleImg.png" alt="about" className='object-cover rounded-[30px] w-full lg:w-110 2xl:w-125 h-85 md:h-110 2xl:h-125 inline-block' width={100} height={100} />
                    </div>
                    <div className='w-full lg:w-[60%] lg:pl-15'>
                        <h4 className='text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5'>Our People & Partners</h4>
                        <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-7 lg:leading-9 py-1.5 text-foreground'>International Workforce & Trusted European Partnerships</h1>
                        <p className='text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal'>EU Placement works with experienced professionals from Ukraine, India, Nepal, the Philippines, Belarus, Uzbekistan, Moldova, and other regions. All workers are carefully selected, professionally prepared, medically approved, and equipped with appropriate work and safety clothing in line with European standards.</p>
                        <p className='text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal mt-2.5'>Our clients trust us as a reliable European workforce partner because we manage the full employment process — including recruitment coordination, workforce logistics, transport, and accommodation. This allows businesses to focus on growth while we deliver consistent and compliant staffing solutions across Europe.</p>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default OurPeople