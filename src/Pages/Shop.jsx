import React from 'react'
import Hero from '../Components/Hero/Hero.jsx';
import Popular from '../Components/Popular/Popular.jsx';
import Offers from '../Components/Offers/Offers.jsx';
import Newcollection from '../Components/Newcollection/Newcollection.jsx';
import News_letter from '../Components/News_letter/News_letter.jsx'
import Footer from '../Components/Footer/Footer.jsx';

const Shop = () => {
  return (
    <div>
    <Hero/>
    <Popular/>
    <Offers/>
    <Newcollection/>
    <News_letter/>
    </div>
  )
}

export default Shop
