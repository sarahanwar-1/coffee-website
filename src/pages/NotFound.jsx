import React from 'react'
import { Link } from 'react-router-dom'
import { FiCoffee } from 'react-icons/fi'

const NotFound = () => {
  return (
    <main className="flex min-h-[65vh] items-center justify-center bg-coffee-cream px-4 py-14">
      <section className="w-full max-w-xl rounded-2xl border border-coffee-cream bg-white p-8 text-center shadow-lg sm:p-12">
        <FiCoffee aria-hidden="true" className="mx-auto text-coffee-orange" size={64} />
        <p className="mt-5 text-6xl font-extrabold text-coffee-orange">404</p>
        <h1 className="mt-2 text-3xl font-bold text-coffee-brown">Page Not Found</h1>
        <p className="mt-3 text-gray-600">
          Sorry, we couldn’t find the page you’re looking for.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/menu"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-coffee-orange px-5 py-3 font-bold text-white transition-colors hover:bg-coffee-brown"
          >
            Order More
          </Link>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-coffee-orange px-5 py-3 font-bold text-coffee-orange transition-colors hover:bg-coffee-orange hover:text-white"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  )
}

export default NotFound