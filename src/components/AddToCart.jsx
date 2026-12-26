import { useState } from 'react'
import { useCart } from '../context/CartContext'



 
function AddToCart({product}) {
    const {addToCart} = useCart();
    const [announcement, setAnnouncement] = useState('');

    function handleClick(){
        addToCart(product);
        setAnnouncement(`${product.name} added to cart`);
    }


  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Add ${product.name} to cart`}
        className="min-h-11 rounded-2xl bg-coffee-orange px-4 py-2 text-white transition-colors hover:bg-coffee-brown"
      >
        Add to Cart
      </button>
      <span className="sr-only" aria-live="polite">{announcement}</span>
    </>
  )
}

export default AddToCart