"use client"
import { EmblaOptionsType } from 'embla-carousel'
import { motion } from 'framer-motion'
import Image from 'next/image'
import '../../public/css/embla.css'
import EmblaCarousel from './ui/EmblaCarousel'

const Testimonials = () => {
    const OPTIONS: EmblaOptionsType = { align: 'start' }
    // const SLIDE_COUNT = 7
    // const SLIDES = Array.from(Array(SLIDE_COUNT).keys())
    const slides = [
        {
            img: "/images/testimonial1.png",
            name: "Jack Young",
            position: "CEO",
            rating:4 ,
            content: "Sea eligendi comprehensam in, lucilius ocurreret vim ne, ne quo justo explicari. Cum ad summo definitionem, liber diceret petentium id his, sit diam case molestiae ea."

        },
        {
            img: "/images/testimonial2.png",
            name: "Hanna Young",
            position: "CEO",
            rating:3 ,
            content: "Sea eligendi comprehensam in, lucilius ocurreret vim ne, ne quo justo explicari. Cum ad summo definitionem, liber diceret petentium id his, sit diam case molestiae ea."

        },
        {
            img: "/images/testimonial3.png",
            name: "Sia Young",
            position: "CEO",
             rating:4 ,
            content: "Sea eligendi comprehensam in, lucilius ocurreret vim ne, ne quo justo explicari. Cum ad summo definitionem, liber diceret petentium id his, sit diam case molestiae ea."

        },
        {
            img: "/images/testimonial1.png",
            name: "Hanna Young",
            position: "CEO",
             rating:3 ,
            content: "Sea eligendi comprehensam in, lucilius ocurreret vim ne, ne quo justo explicari. Cum ad summo definitionem, liber diceret petentium id his, sit diam case molestiae ea."

        },
        {
            img: "/images/testimonial2.png",
            name: "Sia Young",
            position: "",
            rating:4 ,
            content: "Sea eligendi comprehensam in, lucilius ocurreret vim ne, ne quo justo explicari. Cum ad summo definitionem, liber diceret petentium id his, sit diam case molestiae ea."

        }
    ]
    const starCount = 5;

    return (
        <section className='py-17.5 lg:py-25 2xl:py-30'>
            <motion.div
                className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
                <div className='text-center'>
                    <h4 className='text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5'>Testimonials</h4>
                    <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground'>What People Say About EU Placement</h1>
                </div>
                <div className='pt-5 lg:pt-7.5'>
                    <EmblaCarousel options={OPTIONS}>
                        <div className="flex gap-5 lg:gap-7.5 w-full pb-5">
                            {slides.map((item, index) => (
                                <div className="py-4 lg:py-5 px-4 lg:px-7.5 rounded-[20px] lg:rounded-[30px] bg-white w-[80%] md:w-[50%] lg:w-[40%] xl:w-[31%] h-80 shrink-0" key={index}>
                                    <div className='flex gap-4 items-center'>
                                        <Image src={item.img} alt="testimonial" className='w-15 h-15' width={60} height={60} />
                                        <div className='text-foreground leading-5'>
                                            <h6 className='text-base lg:text-[18px] font-semibold'>{item.name}</h6>
                                            <p className='text-[14px] lg:text-base font-normal opacity-[0.5]'>{item.position}</p>
                                        </div>
                                    </div>

                                    <div className="py-4 flex gap-2.5">
                                        {Array.from({ length: starCount }).map((_, index) => {
                                            const isActive = index < item.rating;

                                            return (
                                                <svg
                                                    key={index}
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="21"
                                                    height="20"
                                                    viewBox="0 0 21 20"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M20.8895 7.48386C20.7195 6.96254 20.2687 6.58354 19.7255 6.50442L14.223 5.70487L11.7643 0.736734C11.2774 -0.245578 9.66836 -0.245578 9.18151 0.736734L6.72275 5.70487L1.23329 6.50442C0.691637 6.58354 0.240812 6.96386 0.0708685 7.48541C-0.0990748 8.0054 0.0421395 8.57733 0.435285 8.96031L4.41669 12.8409L3.47747 18.316C3.38532 18.8561 3.60719 19.4035 4.05072 19.7262C4.4958 20.0473 5.08497 20.0893 5.56894 19.8343L10.4723 17.2486L15.3901 19.8343C15.6005 19.9452 15.831 20 16.0599 20C16.358 20 16.6561 19.9063 16.9083 19.7264C17.352 19.4022 17.5737 18.8564 17.4816 18.3163L16.5439 12.8412L20.5253 8.96053C20.9184 8.57866 21.0594 8.0054 20.8895 7.48386Z"
                                                        fill={isActive ? "#566BFC" : "#9DA9FF"}
                                                    />
                                                </svg>
                                            );
                                        })}
                                    </div>

                                    <p className='text-foreground text-[14px] lg:text-base font-normal'>{item.content}</p>
                                </div>
                            ))}
                        </div>
                    </EmblaCarousel>
                    {/* <div className='flex overflow-hidden gap-4 w-full'>
                            <div className="py-5 px-7.5 rounded-[30px] bg-white w-[33%] shrink-0">
                                <div className='flex gap-4'>
                                    <Image src="/images/testimonial1.png" alt="testimonial" className='w-15 h-15' width={60} height={60} />
                                    <div className='text-foreground leading-none'>
                                        <h6 className='text-[18px] font-semibold'>Jack Young</h6>
                                        <p className='font-normal opacity-[0.5]'>CEO</p>
                                    </div>
                                </div>
                                <p>Sea eligendi comprehensam in, lucilius ocurreret vim ne, ne quo justo explicari. Cum ad summo definitionem, liber diceret petentium id his, sit diam case molestiae ea.</p>
                            </div>
                            <div className="py-5 px-7.5 rounded-[30px] bg-white w-[33%] shrink-0">
                                <div className='flex gap-4'>
                                    <Image src="/images/testimonial1.png" alt="testimonial" className='w-15 h-15' width={60} height={60} />
                                    <div className='text-foreground leading-none'>
                                        <h6 className='text-[18px] font-semibold'>Jack Young</h6>
                                        <p className='font-normal opacity-[0.5]'>CEO</p>
                                    </div>
                                </div>
                                <p>Sea eligendi comprehensam in, lucilius ocurreret vim ne, ne quo justo explicari. Cum ad summo definitionem, liber diceret petentium id his, sit diam case molestiae ea.</p>
                            </div>
                            <div className="py-5 px-7.5 rounded-[30px] bg-white w-[33%] shrink-0">
                                <div className='flex gap-4'>
                                    <Image src="/images/testimonial1.png" alt="testimonial" className='w-15 h-15' width={60} height={60} />
                                    <div className='text-foreground leading-none'>
                                        <h6 className='text-[18px] font-semibold'>Jack Young</h6>
                                        <p className='font-normal opacity-[0.5]'>CEO</p>
                                    </div>
                                </div>
                                <p>Sea eligendi comprehensam in, lucilius ocurreret vim ne, ne quo justo explicari. Cum ad summo definitionem, liber diceret petentium id his, sit diam case molestiae ea.</p>
                            </div>
                            <div className="py-5 px-7.5 rounded-[30px] bg-white w-[33%] shrink-0">
                                <div className='flex gap-4'>
                                    <Image src="/images/testimonial1.png" alt="testimonial" className='w-15 h-15' width={60} height={60} />
                                    <div className='text-foreground leading-none'>
                                        <h6 className='text-[18px] font-semibold'>Jack Young</h6>
                                        <p className='font-normal opacity-[0.5]'>CEO</p>
                                    </div>
                                </div>
                                <p>Sea eligendi comprehensam in, lucilius ocurreret vim ne, ne quo justo explicari. Cum ad summo definitionem, liber diceret petentium id his, sit diam case molestiae ea.</p>
                            </div>
                            <div className="py-5 px-7.5 rounded-[30px] bg-white w-[33%] shrink-0">
                                <div className='flex gap-4'>
                                    <Image src="/images/testimonial1.png" alt="testimonial" className='w-15 h-15' width={60} height={60} />
                                    <div className='text-foreground leading-none'>
                                        <h6 className='text-[18px] font-semibold'>Jack Young</h6>
                                        <p className='font-normal opacity-[0.5]'>CEO</p>
                                    </div>
                                </div>
                                <p>Sea eligendi comprehensam in, lucilius ocurreret vim ne, ne quo justo explicari. Cum ad summo definitionem, liber diceret petentium id his, sit diam case molestiae ea.</p>
                            </div>
                       
                    </div> */}

                </div>
            </motion.div>
        </section>
    )
}

export default Testimonials