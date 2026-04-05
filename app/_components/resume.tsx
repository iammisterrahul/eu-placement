"use client";

import { submitResumeForm } from '@/lib/actions/forms';
import { useFormAction } from '@/lib/hooks/useFormAction';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Button from './ui/Button';
import Input from './ui/Input';
import Upload from './ui/Upload';

const Resume = () => {
    const { isPending, handleSubmit } = useFormAction(submitResumeForm);

    return (
        <section>
            <motion.div
                className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
                <div className='flex flex-col-reverse lg:flex-row items-center gap-7.5 lg:gap-0'>
                   
                    <div className='w-full lg:w-[60%] lg:pr-15'>
                        <h4 className='text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5'>Submit Your Resume</h4>
                        <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground'>Post Your Resume for Jobs in Europe</h1>
                        <p className='text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal'>Submit your resume to get matched with trusted employers and verified job offers in Europe.</p>
                        <div>
                            <form onSubmit={handleSubmit}>
                                {/* Honeypot field - hidden from users */}
                                <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
                                <div className='py-5 xl:py-5.5 2xl:py-7.5 w-full'>
                                    <Input type='text' name='name' placeholder='Enter name' required className='w-full md:w-[48%] lg:w-full xl:w-[48%] md:mr-3 2xl:mr-4 mb-2.5 md:mb-3 2xl:mb-4' />
                                    <Input type='email' name='email' placeholder='Enter email' required className='w-full md:w-[50%] lg:w-full xl:w-[49%] mb-2.5 md:mb-3 2xl:mb-4' />
                                    <Input type='tel' name='phone' placeholder='Enter phone number' required className='w-full md:w-[48%] lg:w-full xl:w-[48%] md:mr-3 2xl:mr-4 mb-2.5 md:mb-3 2xl:mb-4' />
                                    <Input type='text' name='designation' placeholder='Enter designation' className='w-full md:w-[50%] lg:w-full xl:w-[49%] mb-2.5 md:mb-3 2xl:mb-4' />
                                    <Upload name='resume' />
                                </div>
                                <div className='text-right'>
                                    <Button type="submit" isLoading={isPending} disabled={isPending}>
                                        {isPending ? 'Submitting...' : 'Submit'}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                     <div className='w-full lg:w-[40%]'>
                        <Image src="/images/resumeImg.png" alt="resume" className='w-full lg:w-110 2xl:w-125 h-85 md:h-110 2xl:h-125 inline-block' width={100} height={100} />
                    </div>
                </div>
            </motion.div>
        </section>
    )
}

export default Resume