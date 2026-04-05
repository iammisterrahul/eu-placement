"use client"
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import Button from './ui/Button'

const Services = () => {
    const serviceData = [
        {
            image: "/images/servicesImage1.png",
            title: "Permanent Hiring",
            content: "Permanent employment is an employment relationship where an individual works for an employer and receives payment directly from them."
        },
        {
            image: "/images/serviceImage2.png",
            title: "Full-time employees",
            content: "A full-time job typically implies a set work week, usually with eight-hour days , although this can vary depending upon the industry and the nature of the position."
        },
        {
            image: "/images/serviceImage3.png",
            title: "Recruitment Process Outsourcing",
            content: "An RPO provider acts as an in-house recruiter for a business, providing efficiency and flexibility to the recruitment process."
        }, {
            image: "/images/serviceImage4.png",
            title: "Executive Search",
            content: "Executive search is a specialised type of recruitment aimed at attracting highly skilled senior management talent to an organisation."
        }
    ]
    return (
        <section className=''>
            <div className='bg-[radial-gradient(ellipse_50.00%_34.37%_at_50.00%_50.00%,_#040CAD_0%,_#080940_100%)] rounded-[30px] lg:rounded-[60px] py-17.5 lg:py-25 2xl:py-30'>
                <motion.div
                    className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                >
                    <div className='text-center'>
                        <h4 className='text-[14px] lg:text-base leading-2 inline-block text-secondary rounded-[100px] border border-primary px-4 py-2.5'>Our Services</h4>
                        <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-normal py-1.5 text-secondary'>How We Help You Get a Job in Europe</h1>
                        <p className='text-secondary text-[16px] 2xl:text-[18px] font-normal leading-normal'>From job matching to documentation and post-arrival support, we manage the complete employment process.</p>
                    </div>
                    <div className='my-5 lg:my-6.5 2xl:my-7.5'>
                        <div className='flex flex-wrap gap-5 lg:gap-6.5 2xl:gap-7.5'>
                            {serviceData.map((item,index)=>(
                            <div key={index} className='flex flex-col md:flex-row gap-4 lg:gap-6.5 md:items-center 2xl:gap-7.5 py-4 2xl:py-5 px-4 lg:px-6.5 2xl:px-7.5 bg-gradient-to-br from-blue-800  lg:from-indigo-500 to-indigo-500 lg:to-blue-800 rounded-[20px] lg:rounded-[30px] lg:w-[48%]'>
                                <Image src={item.image} alt="services" className='w-37.5 md:w-40 lg:w-45 2xl:w-50 h-37.5 md:h-40 lg:h-45 2xl:h-50 block' width={100} height={100} />
                                <div>
                                    <h5 className='text-secondary font-medium leading-6.5 text-[22px] 2xl:text-[24px] pb-2.5'>{item.title}</h5>
                                    <p className='text-secondary font-normal leading-normal text-[14px] 2xl:text-base'>{item.content}</p>
                                </div>
                            </div>
                             ))}
                        </div>
                    </div>
                    <div className='text-center'>
                        <Link href="/contact">
                            <Button>Contact Us</Button>
                        </Link>
                    </div>
                    
                </motion.div>
            </div>
        </section>
    )
}

export default Services