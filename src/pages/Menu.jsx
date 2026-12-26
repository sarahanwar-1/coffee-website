import React from 'react'
import { useState, useMemo } from 'react'
import { FiSearch } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import products from '../data/products'
import AddToCart from '../components/AddToCart'



function Menu() {
    const [searchQuery, setSearchQuery] = useState("");

    const filterProduct = useMemo(()=>{
        return products.filter(product =>
             product.name.toLowerCase().includes(searchQuery.toLowerCase()))
    }, [searchQuery])
  return (
    <div className='bg-coffee-cream py-14 md:py-18 '>
        <div className='max-w-6xl mx-auto px-4 py-10'>
            <div className='mb-12'>
                <h1 className='text-4xl   font-extrabold text-coffee-orange'> Our Menu</h1>
                <p className='text-lg text-gray-600'>Discover our delicious selection of coffee, tea, and pastries.</p>
            </div>

            <div className='mb-8 relative'>
                <FiSearch className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
                <input
                    type='text'
                    placeholder='Search for Coffee...'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className='w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-gray-700 placeholder-gray-400 focus:border-coffee-orange focus:ring focus:ring-coffee-orange focus:ring-opacity-50'
                />

            </div>
            <div className='mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 md:grid-cols-3 lg:grid-cols-4 lg:px-8'>

                {filterProduct.map((product) => (
                    <div key={product.id} className='bg-white p-6 rounded-lg shadow-md'>
                        <img src={product.image} alt={product.name} className='w-full h-48 object-cover rounded-md mb-4' />
                        <h3 className='text-xl font-bold text-gray-800'>{product.name}</h3>
                        <p className='text-gray-600'>{product.description}</p>
                        <p className='text-2xl font-bold text-coffee-orange'>${product.price.toFixed(2)}</p>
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
                ))}

            </div>

        </div>

    </div>
  )
}

export default Menu



