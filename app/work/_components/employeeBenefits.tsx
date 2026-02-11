import Image from 'next/image'
import React from 'react'

const EmployeeBenefits = () => {
    const benefits = ['Accommodation and logistics assistance', 'Work and residence permit guidance for non-EU candidates', 'Dedicated contract coordinator support', 'Workwear and safety equipment (EU standards)', 'Flexible employment options', 'Life insurance options', 'Skill development and professional certifications']
    return (
        <section>
            <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0">
                <div className='w-full flex items-center flex-col lg:flex-row gap-7.5 lg:gap-0'>
                    <div className='w-full lg:w-[40%]'>
                        <Image src="/images/employeeben.png" alt="work" className='object-cover rounded-[30px] w-full lg:w-110 2xl:w-125 h-85 md:h-110 2xl:h-125 inline-block' width={100} height={100} />
                    </div>
                    <div className='w-full lg:w-[60%] lg:pl-15'>
                        <h4 className='text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5'>Employee Benefits & Support</h4>
                        <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground'>We provide full support throughout your employment, including:</h1>
                        <ul>
                            {benefits.map((item, index) => (
                                <li key={index} className='flex gap-4 items-center'><svg className='shrink-0' xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M18.5428 8.06379C18.2408 7.88039 17.9694 7.6468 17.7393 7.37219C17.7626 6.98989 17.8498 6.61479 17.9969 6.26389C18.2675 5.46642 18.5735 4.56306 18.0825 3.86078C17.5915 3.1585 16.6643 3.18084 15.8507 3.20027C15.4911 3.23891 15.1279 3.21329 14.7766 3.1245C14.5894 2.80639 14.4557 2.45717 14.3814 2.09196C14.1507 1.27118 13.8876 0.343542 13.0795 0.0657376C12.3002 -0.196526 11.5786 0.380453 10.9406 0.887495C10.6654 1.15007 10.3464 1.3578 9.99953 1.50041C9.64904 1.35896 9.32654 1.15118 9.04822 0.887495C8.41214 0.383367 7.69331 -0.19944 6.91031 0.066709C6.10406 0.340628 5.84089 1.27118 5.60841 2.09196C5.53413 2.45599 5.40179 2.80438 5.21691 3.12256C4.86494 3.21111 4.50126 3.23737 4.14098 3.20027C3.3245 3.17696 2.4048 3.1517 1.90915 3.86078C1.41349 4.56986 1.72316 5.46642 1.9947 6.26292C2.1439 6.61329 2.23237 6.98855 2.25601 7.37122C2.02639 7.64619 1.75531 7.88012 1.45348 8.06379C0.772772 8.54946 0 9.10216 0 9.99968C0 10.8972 0.772772 11.448 1.45348 11.9356C1.75524 12.1189 2.02632 12.3526 2.25601 12.6272C2.23486 13.0097 2.1489 13.3853 2.00214 13.7364C1.73246 14.5329 1.42744 15.4363 1.91752 16.1386C2.40759 16.8409 3.33194 16.8185 4.14935 16.7991C4.5092 16.7604 4.87273 16.786 5.22435 16.8749C5.41069 17.1933 5.544 17.5424 5.61864 17.9074C5.84926 18.7282 6.11243 19.6558 6.92054 19.9336C7.0501 19.977 7.18528 19.9993 7.32134 19.9997C7.97527 19.9017 8.58305 19.591 9.05845 19.1119C9.33371 18.8493 9.65266 18.6416 9.99953 18.499C10.35 18.6404 10.6725 18.8482 10.9509 19.1119C11.5879 19.6199 12.3095 20.1998 13.0897 19.9327C13.8959 19.6587 14.1591 18.7282 14.3916 17.9084C14.4661 17.5437 14.5994 17.1948 14.7859 16.8768C15.1365 16.7876 15.4991 16.7614 15.8581 16.7991C16.6746 16.8195 17.5943 16.8477 18.0899 16.1386C18.5856 15.4295 18.2759 14.5329 18.0044 13.7355C17.8562 13.3854 17.7678 13.011 17.7431 12.6291C17.9728 12.3539 18.2442 12.1199 18.5465 11.9365C19.2272 11.4509 20 10.8972 20 9.99968C20 9.10216 19.2244 8.55044 18.5428 8.06379Z" fill="#49ADF4" />
                                    <path d="M9.0696 12.6709C8.97801 12.6711 8.88728 12.6523 8.80268 12.6156C8.71809 12.5789 8.64129 12.5251 8.57674 12.4572L6.71688 10.5145C6.59369 10.3764 6.52662 10.1937 6.5298 10.005C6.53299 9.81627 6.60619 9.6362 6.73397 9.50272C6.86176 9.36925 7.03415 9.29279 7.21484 9.28946C7.39553 9.28613 7.57039 9.35619 7.70261 9.48487L9.1347 10.9807L12.3709 8.44553C12.5188 8.3296 12.7048 8.27983 12.888 8.30715C13.0711 8.33448 13.2363 8.43666 13.3473 8.59123C13.4583 8.7458 13.5059 8.94009 13.4798 9.13136C13.4536 9.32263 13.3558 9.49522 13.2078 9.61115L9.48807 12.5252C9.36732 12.6197 9.2205 12.6708 9.0696 12.6709Z" fill="white" />
                                </svg><span className='text-foreground text-[20px] 2xl:text-[24px] font-normal leading-6 lg:leading-normal'>{item}</span></li>
                            ))}

                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default EmployeeBenefits