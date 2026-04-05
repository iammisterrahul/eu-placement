"use client";

import Button from '@/app/_components/ui/Button';
import Input from '@/app/_components/ui/Input';
import TextArea from '@/app/_components/ui/TextArea';
import { submitContactForm } from '@/lib/actions/forms';
import { useFormAction } from '@/lib/hooks/useFormAction';
import Image from 'next/image';

const ContactForm = () => {
  const { isPending, handleSubmit } = useFormAction(submitContactForm, "Message sent successfully!");

  return (
    <section className='py-17.5 lg:py-25 2xl:py-30'>
            <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0">
                <div className='text-center'>
                     <h4 className='text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5'>Contact Us</h4>
                        <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground'>Get in Touch with EU Placement</h1>
                        <p className='text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal'>Your Partner for Jobs and Workforce Solutions Across Europe</p>
                </div>
                <div className='flex flex-col lg:flex-row items-center gap-5 lg:gap-0 pt-5 xl:pt-5.5 2xl:pt-7.5'>
                   
                    <div className='w-full lg:w-[50%] lg:pr-4'>
                       
                        <div>
                            <form onSubmit={handleSubmit}>
                                {/* Honeypot field - hidden from users */}
                                <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
                                <div className='w-full'>
                                <Input type='text' name='name' placeholder='Enter name' required className='w-full mb-2.5 md:mb-3 2xl:mb-4'/>
                                <Input type='email' name='email' placeholder='Enter email' required className='w-full mb-2.5 md:mb-3 2xl:mb-4'/>
                                <Input type='tel' name='phone' placeholder='Enter phone number' required className='w-full mb-2.5 md:mb-3 2xl:mb-4'/>
                                <TextArea name='message' placeholder='Enter Message' required className='w-full mb-2.5 md:mb-3 2xl:mb-4'/>
                                </div>
                                <div className='text-right'>
                                <Button type="submit" isLoading={isPending} disabled={isPending}>
                                    {isPending ? 'Submitting...' : 'Submit'}
                                </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                     <div className='w-full lg:w-[50%]'>
                         <Image src="/images/contactImg.png" alt="contact" className='w-full lg:w-120 2xl:w-145 h-65 md:h-85 2xl:h-101 inline-block object-cover rounded-[26px] border border-primary' width={100} height={100} />
                    </div>
                </div>
            </div>
        </section>
  )
}

export default ContactForm