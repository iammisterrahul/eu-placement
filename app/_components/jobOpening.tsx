type Job = {
  title: string
  slug?: string
  candidate?: string
  candidates?: string | null
  employment?: string
  employment_contract?: string | null
  workLocation?: string
  work_location?: string | null
  city?: string
  registration_city?: string | null
}
type JobOpeningProps = {
  jobData: Job[],
  showButton?: boolean;
}

import Link from 'next/link'
import Button from './ui/Button'

const JobOpening = ({ jobData, showButton = true }: JobOpeningProps) => {


  return (
    <section className='py-17 lg:py-25 2xl:py-30'>
      <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0">
        <div className='text-center'>
          <h4 className='text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5'>Job Openings</h4>
          <h1 className='text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground'>Current Job Openings in Europe</h1>
          <p className='text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal'>Explore verified and legal job opportunities across multiple industries in Europe.</p>
        </div>
        <div className='my-5 lg:my-6.5 2xl:my-7.5'>
          {jobData.length === 0 ? (
            <p className='text-foreground/60 text-center py-10'>Currently no openings available. Please check back soon for new opportunities across Europe.</p>
          ) : (
            jobData.map((item, index) => {
              const candidateVal = item.candidate || item.candidates;
              const employmentVal = item.employment || item.employment_contract;
              const locationVal = item.workLocation || item.work_location;
              const cityVal = item.city || item.registration_city;
              const href = item.slug ? `/jobs/${item.slug}` : '/jobs';

              return (
                <Link key={index} href={href} className='block bg-white border rounded-[26px] border-primary p-4 lg:p-5 mb-5 lg:mb-6.5 2xl:mb-7.5 hover:shadow-md transition-shadow'>
                  <h4 className='text-foreground text-[20px] lg:text-[22px] 2xl:text-[24px] font-semibold leading-none'>{item.title}</h4>
                  <div className='py-5 lg:py-6.5 2xl:py-7.5'>
                    <ul className='md:border-b md:border-b-[#C3CFE2] md:pb-3 2xl:pb-4 md:mb-3 2xl:mb-4 md:[&>li]:inline-block [&>li]:text-foreground [&>li]:mb-2.5 md:[&>li]:mb-0 text-[14px] md:text-base leading-none md:leading-none font-normal'>
                      {candidateVal && <li className='md:border-r md:border-r-[#C3CFE2] md:pr-6.5 2xl:pr-7.5 md:mr-6.5 2xl:mr-7.5'><span className='font-semibold'>Candidates: </span>{candidateVal}</li>}
                      {employmentVal && <li><span className='font-semibold'>Employment contract: </span>{employmentVal}</li>}
                    </ul>
                    <ul className='md:border-b md:border-b-[#C3CFE2] md:pb-3 2xl:pb-4 md:[&>li]:inline-block md:[&>li]:text-foreground text-[14px] md:text-base leading-normal md:leading-none font-normal [&>li]:mb-2.5 md:[&>li]:mb-0'>
                      {locationVal && <li className='md:border-r md:border-r-[#C3CFE2] md:pr-6.5 2xl:pr-7.5 md:mr-6.5 2xl:mr-7.5'><span className='font-semibold'>Work Location: </span>{locationVal}</li>}
                      {cityVal && <li><span className='font-semibold'>Registration city: </span>{cityVal}</li>}
                    </ul>
                  </div>
                  <span className="bg-primary px-2.5 xl:px-3 2xl:px-4 py-1.5 xl:py-2 rounded-[100px] border border-border text-secondary text-base 2xl:text-[18px] inline-block">Show Details</span>
                </Link>
              );
            })
          )}

        </div>
        {showButton && jobData.length > 0 &&
          <div className='text-center'>
            <Link href='/jobs'><Button>Explore More Jobs</Button></Link>
          </div>}
      </div>
    </section>
  )
}

export default JobOpening