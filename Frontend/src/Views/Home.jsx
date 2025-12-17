import React from 'react'
import Banner from '../Component/Banner'
import Product from '../Component/Product'
import Restuarent from '../Component/Restuarent'
import Food from '../Component/Food'
import Footer from '../Component/Footer'

function Home() {
  return (
    <div>
      <Banner/>
      <Product/>
      <Restuarent/>
      <Food/>
      <Footer/>
    </div>
  )
}

export default Home
