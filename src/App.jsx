import React from 'react';
import Navbar from './assets/components/navbar.jsx';
import Showcase from './assets/components/Showcase.jsx';
import HomeCard from './assets/components/HomeCard.jsx';
import JobsListing from './assets/components/jobsListing.jsx';
import ViewAllJobs from './assets/components/ViewAllJobs.jsx';


const App = () => {
  return (
    <>
    <Navbar />
    <Showcase title="become a react developer" description="find the react job that fit your skills and needs" />

    <HomeCard/>
    <JobsListing />
    <ViewAllJobs/>
    </>
  )
}

export default App