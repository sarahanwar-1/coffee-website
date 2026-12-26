import React from 'react'
import { Link } from 'react-router-dom'
import heroImage from './../assets/heroimg.jpg'

function Hero() {
  return (
    <section className='relative isolate -mt-[112px] flex min-h-screen w-full items-center overflow-hidden bg-coffee-espresso pt-[112px]'>
        <img
            className='absolute inset-0 z-0 h-full w-full object-cover object-center'
            src={heroImage}
            alt=''
            aria-hidden='true'
        />
        <div className='absolute inset-0 z-10 bg-black/50' aria-hidden='true' />
        <div className='relative z-20 mx-auto w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-12 xl:px-16'>
            <div className='max-w-2xl rounded-3xl border border-white/20 bg-black/30 p-5 text-white shadow-2xl backdrop-blur-sm sm:p-8 lg:ml-auto lg:p-10'>
                <p className='mb-4 mt-0 inline-flex items-center justify-center rounded-full bg-coffee-orange px-4 py-2 font-bold text-white'>🍵Fresh, fast Order</p>
                <h1 className='mb-6 mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl'>
                    <span className='text-coffee-cream'>Your favorite coffee,
                     </span> delivered fast </h1>
                     <p className='mt-4 text-base text-white/90 sm:text-lg'>
                        Order your favorite coffee in just a few clicks!
                     </p>

                     <div className='mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center'>
                        <Link  to="/menu"
                         className='w-full rounded-full bg-coffee-orange px-6 py-3 text-center font-bold text-white hover:bg-coffee-brown sm:w-auto' > Explore Menu  </Link>
                        <Link 
                        to="/cart"
                        className='w-full rounded-full border-2 border-white/80 px-6 py-3 text-center font-bold text-white hover:bg-white/15 sm:w-auto'>View Cart</Link>
                     </div>
            </div>
        </div>
    </section>
  )
}

export default Hero