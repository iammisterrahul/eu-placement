"use client";

import { submitRequirementForm } from '@/lib/actions/forms';
import { useFormAction } from '@/lib/hooks/useFormAction';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import TiptapEditor from '../dashboard/_components/TiptapEditor';
import Button from './ui/Button';
import Input from './ui/Input';

const Requirement = () => {
    const [details, setDetails] = useState('');
    const [editorKey, setEditorKey] = useState(0);
    const { isPending, handleSubmit } = useFormAction(
        submitRequirementForm,
        "Submitted successfully!",
        () => { setDetails(''); setEditorKey(k => k + 1); }
    );

    return (
        <section className='py-17.5 lg:py-25 2xl:py-30'>
            <motion.div
                className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
                <div className='flex flex-col lg:flex-row items-center gap-7.5 lg:gap-0'>
                    <div className='w-full lg:w-[40%]'>
                         <Image src="/images/reqimg.png" alt="footer logo" className='w-full lg:w-110 2xl:w-125 h-85 md:h-110 2xl:h-125 inline-block' width={100} height={100} />
                    </div>
                    <div className='w-full lg:w-[60%] lg:pl-15'>
                        <h4 className='text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5'>Your Requirement</h4>
                        <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground'>Post Your Hiring Requirement for Europe</h1>
                        <p className='text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal'>Connect with verified candidates and get end-to-end recruitment support across Europe.</p>
                        <div>
                            <form onSubmit={handleSubmit}>
                                {/* Honeypot field - hidden from users */}
                                <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
                                <div className='py-5 xl:py-5.5 2xl:py-7.5 w-full'>
                                <Input type='text' name='name' placeholder='Enter name' required className='w-full md:w-[48%] lg:w-full xl:w-[48%] md:mr-3 2xl:mr-4 mb-2.5 md:mb-3 2xl:mb-4'/>
                                <Input type='email' name='email' placeholder='Enter email' required className='w-full md:w-[50%] lg:w-full xl:w-[49%] mb-2.5 md:mb-3 2xl:mb-4'/>
                                <Input type='tel' name='phone' placeholder='Enter phone number' required className='w-full md:w-[48%] lg:w-full xl:w-[48%] md:mr-3 2xl:mr-4 mb-2.5 md:mb-3 2xl:mb-4'/>
                                <Input type='text' name='designation' placeholder='Enter designation' className='w-full md:w-[50%] lg:w-full xl:w-[49%] mb-2.5 md:mb-3 2xl:mb-4'/>
                                <input type="hidden" name="details" value={details} />
                                <TiptapEditor key={editorKey} content={details} onChange={setDetails} />
                                </div>
                                <div className='text-right'>
                                <Button type="submit" isLoading={isPending} disabled={isPending}>
                                    {isPending ? 'Submitting...' : 'Submit'}
                                </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    )
}

export default Requirement