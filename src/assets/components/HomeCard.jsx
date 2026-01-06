import React from 'react'

const HomeCard = () => {
  return (
    <div className="cards">
      <div className='home-card'>
      <h2 className='home-card-title'>Welcome to React Job Board</h2>
      <p className='home-card-description'>Your one-stop destination for finding the best React developer jobs. Browse through a variety of listings and find the perfect match for your skills and career goals.</p>
      <button className='home-card-button'>Explore Jobs</button>
    </div>
    <div className="home-card employer">
      <h2 className='home-card-title'>for employers</h2>
      <p className='home-card-description'>Looking to hire top React talent? Post your job listings here and connect with skilled developers ready to take on your projects.</p>
      <button className='home-card-button'>add a Job</button>
    </div>
    </div>
  )
}

export default HomeCard