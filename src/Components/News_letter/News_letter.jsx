import React from 'react'
import './News_letter.css'

const News_letter = () => {
  return (
    <div className='newsletter'>
      <h1>Get Exclusive Offer on your Email</h1>
      <p>Subscribe to our newsletter and stay updated</p>
      <div>
        <input type="email" placeholder='Your E-mail id' />
        <button>Subscribe</button>
      </div>
    </div>
  )
}

export default News_letter
