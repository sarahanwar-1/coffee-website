import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi'

function Cart() {
  const { cartItems, cartCount, changeQuantity, removeFromCart } = useCart();
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <section
      aria-labelledby="cart-heading"
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-14"
    >
      <h1 id="cart-heading" className="px-1 py-4 text-3xl font-bold text-coffee-orange sm:px-4 sm:py-6 sm:text-4xl">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="rounded-xl bg-white p-6 shadow-md sm:p-8">
          <p className="text-lg text-coffee-brown">Your cart is empty.</p>
          <Link
            to="/#menu"
            className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-coffee-orange px-5 py-2 font-semibold text-white transition-colors hover:bg-coffee-brown"
          >
           Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <ul aria-label="Items in your shopping cart" className="space-y-4">
            {cartItems.map((item) => (
              <li key={item.id}>
                <article
                  aria-labelledby={`cart-item-${item.id}`}
                  className="flex min-w-0 flex-col gap-4 rounded-xl border-b border-coffee-orange/15 bg-white p-4 shadow-md sm:flex-row sm:items-center sm:p-6"
                >
                  <img
                    src={item.image}
                    alt={`${item.name} coffee`}
                    className="aspect-square w-24 shrink-0 rounded-lg object-cover sm:h-28 sm:w-28"
                  />

                  <div className="min-w-0 flex-1">
                    <h2 id={`cart-item-${item.id}`} className="break-words text-lg font-bold text-coffee-brown">
                      {item.name}
                    </h2>
                    <p className="mt-1 break-words text-sm text-gray-700">{item.description}</p>
                    <p className="mt-2 text-sm text-gray-700">
                      ${item.price.toFixed(2)} each
                    </p>
                    <p className="mt-1 font-bold text-coffee-orange">
                      Item total: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div
                    role="group"
                    aria-label={`${item.name} quantity controls`}
                    className="flex flex-wrap items-center gap-2 self-start rounded-lg bg-gray-100 p-2 sm:self-center"
                  >
                    <button
                      type="button"
                      aria-label={`Decrease ${item.name} quantity`}
                      disabled={item.quantity <= 1}
                      onClick={() => changeQuantity(item.id, -1)}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-coffee-orange text-white transition-colors hover:bg-coffee-brown disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FiMinus aria-hidden="true" focusable="false" />
                    </button>
                    <output
                      aria-label={`${item.name} quantity`}
                      aria-live="polite"
                      className="min-w-8 text-center font-semibold text-coffee-espresso"
                    >
                      {item.quantity}
                    </output>
                    <button
                      type="button"
                      aria-label={`Increase ${item.name} quantity`}
                      onClick={() => changeQuantity(item.id, 1)}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-coffee-orange text-white transition-colors hover:bg-coffee-brown"
                    >
                      <FiPlus aria-hidden="true" focusable="false" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name} from cart`}
                      onClick={() => removeFromCart(item.id)}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-coffee-orange text-white transition-colors hover:bg-coffee-brown"
                    >
                      <FiTrash2 aria-hidden="true" focusable="false" />
                    </button>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <section
            aria-labelledby="order-summary-heading"
            className="mt-6 rounded-xl border border-coffee-orange/50 bg-[#fffdf2] p-5 sm:p-6"
          >
            <h2 id="order-summary-heading" className="sr-only">Order summary</h2>
            <dl className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-coffee-espresso sm:text-base">
                  Subtotal <span className="ml-1">{cartCount} {cartCount === 1 ? 'Item' : 'Items'}</span>
                </dt>
                <dd aria-live="polite" className="font-semibold text-coffee-espresso">
                  ${subtotal.toFixed(2)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-coffee-espresso sm:text-base">Shipping</dt>
                <dd className="font-semibold text-coffee-espresso">Free</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-coffee-orange/30 pt-3">
                <dt className="text-lg font-bold text-coffee-espresso">Total</dt>
                <dd aria-live="polite" className="text-2xl font-bold text-coffee-orange sm:text-3xl">
                  ${total.toFixed(2)}
                </dd>
              </div>
            </dl>
            <div className="mt-5 grid gap-3">
              <Link
                to="/checkout"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-coffee-orange px-4 py-3 text-center font-bold text-white transition-colors hover:bg-coffee-brown focus-visible:outline-offset-4"
              >
                Proceed to Checkout
              </Link>
              <Link
                to="/#menu"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-coffee-orange bg-white px-4 py-3 text-center font-bold text-coffee-orange transition-colors hover:bg-coffee-orange hover:text-white focus-visible:outline-offset-4"
              >
                Continue Shopping
              </Link>
            </div>
          </section>
        </>
      )}
    </section>
  )
}

export default Cart