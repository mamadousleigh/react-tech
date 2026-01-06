import React from 'react'
import jobs from '../jobs.json';




const jobsListing = () => {

 
  const resentJobs = jobs.slice(0, 4);

  return (
    <>
    <div className="jobs" id="jobs">
       {resentJobs.map((job, index) => (
       <div className="job-card" key={index}>
        <h3 className='job-card-title'>{job.title}</h3>
        <p className='job-card-salary'>{job.salary}</p>
        <p className='job-card-company'>{job.company}</p>
        <a href={`/job/${job.id}`}>{job.location}</a>
        <p className='job-card-description'>{job.description}</p>
        <button className='job-card-button'>Apply Now</button>
      </div>
    ))}
    </div>
     
    </>
  )
}

export default jobsListing