import React from 'react'
import './breadcrums.css'
import Product from '../../Pages/Product'
import arrow_icon from '../Assests/breadcrum_arrow.png'

const BreadCrums = (props) => {
    const {product} = props;
  return (
    <div className='breadcrums'>
      HOME <img src={arrow_icon} alt="" /> SHOP <img src={arrow_icon} alt="" />  {product.category} <img src={arrow_icon} alt="" /> {product.name}
    </div>
  )
}

export default BreadCrums;
