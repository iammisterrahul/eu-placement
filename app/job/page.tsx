import { getRecentApprovedJobs } from '@/lib/actions/jobs';
import type { Metadata } from "next";
import Image from 'next/image';
import Faq from '../_components/faq';
import Footer from '../_components/footer';
import JobOpening from '../_components/jobOpening';
import Navbar from '../_components/navbar';
import SocialIcons from '../_components/socialIcons';

export const metadata: Metadata = {
  title: "Job Openings",
  description:
    "Browse current job openings and full-time employment opportunities in Europe with EU Placement.",
  openGraph: {
    title: "Job Openings | EU Placement",
    description:
      "Current full-time employment opportunities in Europe.",
    url: "https://euplacement.com/job",
  },
};

const JobOpenings = async () => {
    const jobData = await getRecentApprovedJobs(10);

    return (
        <main>
            <section className="min-h-screen rounded-b-[60px] bg-[url('/images/jobOpeningMobBg.png')]  xl:bg-[url('/images/jobOpeningBg.png')] bg-no-repeat bg-cover relative">
                <Navbar />
                <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[28px] md:text-[50px] 2xl:text-[56px] text-white font-light leading-8 md:leading-12.5 2xl:leading-14">Job Openings</h1>
                <SocialIcons />
            </section>
            <div className="relative">
                <Image src="/images/blur1.png" alt="blur" className='block w-100 h-100 absolute top-1/2 -translate-y-1/2 right-0' width={100} height={100} />
                <JobOpening jobData={jobData} showButton={false}/>
            </div>
            <div className="relative">
                <Image src="/images/blur2.png" alt="blur" className='block w-100 h-100 absolute top-1/2 -translate-y-1/2 left-0' width={100} height={100} />
                <Faq />
            </div>
            <Footer />
        </main>
    )
}

export default JobOpenings