import React from 'react'
import { Link } from 'react-router-dom'
import products from '../data/products'
import AddToCart from './AddToCart'

function ProductPreview() {
  return (
        <section id="menu" aria-labelledby="popular-picks-heading" className='bg-coffee-cream py-14 md:py-18 '>
            <div className='max-w-6xl mx-auto px-10'>
                <h2 id="popular-picks-heading" className='mb-6 text-4xl md:text-5xl font-extrabold text-coffee-orange'>Popular Picks</h2>
            </div>
            {/* {single card} */}
            <div className='mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 md:grid-cols-3 lg:grid-cols-4 lg:px-8'>
                {products.map((product) => (
                    <article key={product.id} className='overflow-hidden rounded-xl border border-coffee-cream bg-white p-4 shadow-md transition-all hover:shadow-xl'>
                        <img
                            className='aspect-[4/3] w-full rounded-xl object-cover'
                            src={product.image}
                            alt={product.name}
                        />
                        <div className='pt-4'>
                            <h3 className='text-xl font-bold text-coffee-orange'>{product.name}</h3>
                            <p className='text-sm text-gray-600'>{product.description}</p>
                            <div className='mt-4'>
                                <span className='text-xl font-bold text-coffee-orange'>${product.price.toFixed(2)}</span>
                            </div>
                            <div className='mt-4 flex flex-wrap gap-3'>
                                <AddToCart product={product} />
                                <Link
                                    to={`/product/${product.id}`}
                                    className='inline-flex min-h-11 items-center rounded-2xl border border-coffee-orange px-4 py-2 font-semibold text-coffee-orange transition-colors hover:bg-coffee-orange hover:text-white'
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
  )
}

export default ProductPreview