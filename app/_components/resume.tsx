import React from 'react'
import Input from './ui/Input'
import Button from './ui/Button'
import Image from 'next/image'
import Upload from './ui/Upload'

const Resume = () => {
    return (
        <section>
            <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0">
                <div className='flex flex-col-reverse lg:flex-row items-center gap-7.5 lg:gap-0'>
                   
                    <div className='w-full lg:w-[60%] lg:pr-15'>
                        <h4 className='text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5'>Submit Your Resume</h4>
                        <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground'>Post Your Resume for Jobs in Europe</h1>
                        <p className='text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal'>Submit your resume to get matched with trusted employers and verified job offers in Europe.</p>
                        <div>
                            <form>
                                <div className='py-5 xl:py-5.5 2xl:py-7.5 w-full'>
                                    <Input type='text' placeholder='Enter name' className='w-full md:w-[48%] lg:w-full xl:w-[48%] md:mr-3 2xl:mr-4 mb-2.5 md:mb-3 2xl:mb-4' />
                                    <Input type='email' placeholder='Enter email' className='w-full md:w-[50%] lg:w-full xl:w-[49%] mb-2.5 md:mb-3 2xl:mb-4' />
                                    <Input type='tel' placeholder='Enter phone number' className='w-full md:w-[48%] lg:w-full xl:w-[48%] md:mr-3 2xl:mr-4 mb-2.5 md:mb-3 2xl:mb-4' />
                                    <Input type='text' placeholder='Enter designation' className='w-full md:w-[50%] lg:w-full xl:w-[49%] mb-2.5 md:mb-3 2xl:mb-4' />
                                    {/* <TextArea placeholder='Share more details' className='w-full' /> */}
                                    <Upload/>
                                </div>
                                <div className='text-right'>
                                    <Button>Submit</Button>
                                </div>
                            </form>
                        </div>
                    </div>
                     <div className='w-full lg:w-[40%]'>
                        <Image src="/images/resumeImg.png" alt="resume" className='w-full lg:w-110 2xl:w-125 h-85 md:h-110 2xl:h-125 inline-block' width={100} height={100} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Resume