import React from 'react'
import { useParams, Link } from 'react-router-dom'
import products from '../data/products'
import AddToCart from '../components/AddToCart'
import { FiArrowLeft } from 'react-icons/fi'

const ProductDetail = () => {
  const { productId } = useParams()

  const product = products.find((p) => p.id === Number(productId))

  if (!product) {
    return (
      <div className='max-w-2xl mx-auto py-20 text-center'>
        <h1 className='text-3xl font-bold text-coffee-brown'>Product not Found</h1>
        <p className='text-gray-500 mb-2'>We couldent find coffee you are looking for</p>
        <Link to="/menu" className='inline-block px-6 py-3 bg-coffee-orange text-white font-bold rounded-lg'>
        Back to Menu
        </Link>
      </div>
    )
  }


  return (
    <div className='bg-coffee-cream min-h-screen py-12 px-4'>
<div className='max-w-4xl mx-auto'>
  <Link to="/menu" className='inline-flex items-center gap-2 text-coffee font-semibold mb-5 hover:text-coffee-orange'>
  <FiArrowLeft /> Back to Menu
  </Link>
  <div className='grid grid-cols-1 items-center gap-6 overflow-hidden rounded-lg border border-coffee-orange bg-white p-4 md:grid-cols-2'>
    <img src={product.image} alt={product.name} className='h-64 w-full rounded-lg object-cover md:h-80'/>
    <div className='p-8'>
      <h1 className='text-3xl font-extrabold text-coffee-brown mb-2 '>{product.name}</h1>
      <p className='text-gray-600 mb-3 ' >{product.description}</p>
      <p className='text-3xl font-bold text-coffee-orange mb-4'>${product.price.toFixed(2)}</p>
      <AddToCart product={product}/>

    </div>
  </div>
</div>
    </div>
  )
}

export default ProductDetail