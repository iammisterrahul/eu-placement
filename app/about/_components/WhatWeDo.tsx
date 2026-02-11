import Image from 'next/image'
import React from 'react'

const WhatWeDo = () => {
    const points = ['Welding and metal fabrication services',
        'Locksmith and mechanical workforce solutions',
        'Steel structure construction and assembly staffing',
        'Rail vehicle, bus, and transport manufacturing support',
        'Road and railway infrastructure workforce supply',
        'Electrical and electromechanical staffing',
        'Shipbuilding and industrial workforce services',
        'General and physical labour recruitment based on project needs']
    return (
        <section>
            <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0">
                <div className='w-full flex items-center flex-col-reverse lg:flex-row gap-7.5 lg:gap-0'>
                    <div className='w-full lg:w-[60%] lg:pr-15'>
                        <h4 className='text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5'>What We Do</h4>
                        <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-7 lg:leading-9 py-1.5 text-foreground'>Skilled Workforce & Industrial Staffing Services in Europe</h1>
                        <div className='text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal'>
                            <p>We specialize in European workforce recruitment and industrial staffing services, supplying skilled and semi-skilled workers to companies across multiple European countries. Our personnel work directly at client production facilities or project locations under the supervision of the principal contractor.</p>
                            <p className='my-2.5'>Our recruitment and staffing services include:</p>
                            <ul className='list-disc pl-4'>
                                {points.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                            <p className='mt-2.5'>We help European companies ensure continuity of operations by providing reliable, job-ready professionals.</p>
                        </div>
                    </div>
                    <div className='w-full lg:w-[40%]'>
                        <Image src="/images/whatWeDoImg.png" alt="about" className='object-cover rounded-[30px] w-full lg:w-110 2xl:w-125 h-85 md:h-110 2xl:h-125 inline-block' width={100} height={100} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WhatWeDo