import { Link, useParams } from 'react-router-dom'
import AddToCart from '../components/AddToCart'
import products from '../data/products'

function Product() {
  const { productId } = useParams()
  const product = products.find((item) => item.id === Number(productId))

  if (!product) {
    return (
      <section
        aria-labelledby="product-not-found-heading"
        className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-14"
      >
        <h1 id="product-not-found-heading" className="text-3xl font-bold text-coffee-orange">
          Product not found
        </h1>
        <p className="mt-3 text-coffee-brown">That coffee may no longer be available.</p>
        <Link
          to="/#menu"
          className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-coffee-orange px-5 py-2 font-semibold text-white transition-colors hover:bg-coffee-brown"
        >
          Browse coffees
        </Link>
      </section>
    )
  }

  return (
    <section
      aria-labelledby="product-heading"
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-14"
    >
      <nav aria-label="Breadcrumb" className="mb-6 text-sm">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link to="/" className="font-semibold text-coffee-brown underline underline-offset-4">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-coffee-espresso">{product.name}</li>
        </ol>
      </nav>

      <div className="grid min-w-0 grid-cols-1 items-center gap-6 rounded-2xl bg-white p-4 shadow-md sm:gap-8 sm:p-6 md:grid-cols-2 md:gap-12 md:p-10">
        <img
          src={product.image}
          alt={`${product.name} coffee`}
          className="aspect-[4/3] w-full rounded-xl object-cover md:aspect-square"
        />
        <div className="min-w-0">
          <h1 id="product-heading" className="break-words text-3xl font-bold text-coffee-orange sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-gray-700 sm:text-lg">
            {product.description}
          </p>
          <p className="mt-6 text-2xl font-bold text-coffee-brown">
            ${product.price.toFixed(2)}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <AddToCart product={product} />
            <Link
              to="/#menu"
              className="inline-flex min-h-11 items-center rounded-lg px-4 py-2 font-semibold text-coffee-brown underline underline-offset-4 hover:text-coffee-orange"
            >
              Browse all coffees
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Product
