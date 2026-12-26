import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { FiMapPin, FiMail, FiPhone, FiLoader, FiCheckCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Checkout = () => {
    const { cartCount, cartItems, clearCart } = useCart();
    const [orderPlaced, setOrderPlaced] = useState(false);

    

    const [formData, setFormData] = useState({
        address: "",
        email: "",
        phone: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    if(orderPlaced){
        return (
            <section className="mx-auto max-w-lg px-4 py-12 text-center sm:py-16">
                <FiCheckCircle size={64} aria-hidden="true" className="mx-auto mb-4 text-green-500" />
                <h2 className="mb-2 text-2xl font-bold text-coffee-orange sm:text-3xl">
                    Order Placed Successfully
                </h2>
                <p className="mb-5 text-gray-800">
                    Thank you for your order. Your order is on the way.
                </p>

                <div className="flex flex-wrap justify-center gap-3">
                    <Link
                        to="/menu"
                        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-coffee-orange px-5 py-3 font-bold text-white transition-colors hover:bg-coffee-brown"
                    >
                        Order More
                    </Link>
                    <Link
                        to="/"
                        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-coffee-orange px-5 py-3 font-bold text-white transition-colors hover:bg-coffee-brown"
                    >
                        Back to Home
                    </Link>
                </div>
            </section>
        );
    }

    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const shipping = subtotal >= 50 ? 0 : 5.00;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (error) setError("");
    }

    function validateForm() {
        if (!formData.address.trim()) {
            return "Shipping address is required.";
        }
        if (!formData.email.trim()) {
            return "Email is required.";
        }
        if (!formData.phone.trim()) {
            return "Phone number is required.";
        }
        return "";
    }

    function handlePlaceOrder(event) {
        event.preventDefault();
        if (cartItems.length === 0) {
            setError("Your cart is empty.");
            return;
        }

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            clearCart();
           setOrderPlaced(true)

            setFormData({
                address: "",
                email: "",
                phone: "",
            });
        }, 2000);
    }

    return (
        <main className="bg-[#fffdf2]">
            <section
                aria-labelledby="checkout-heading"
                className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
            >
                <h1 id="checkout-heading" className="mb-6 text-3xl font-bold text-coffee-black sm:text-4xl">
                    Checkout
                </h1>

                <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(18rem,1fr)] lg:gap-8">
                    <div className="min-w-0 space-y-6">
                        <section aria-labelledby="order-items-heading">
                            <h2 id="order-items-heading" className="mb-3 text-xl font-bold text-coffee-espresso sm:text-2xl">
                                Order Items <span className="text-base font-semibold">({cartCount})</span>
                            </h2>

                            {cartItems.length > 0 ? (
                                <ul aria-label="Items in your order" className="space-y-3">
                                    {cartItems.map((item) => (
                                        <li key={item.id}>
                                            <article className="flex min-w-0 flex-col gap-3 border-b border-coffee-brown/30 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                                                <div className="flex min-w-0 items-center gap-4">
                                                    {item.image && (
                                                        <img
                                                            src={item.image}
                                                            alt=""
                                                            className="h-16 w-16 shrink-0 rounded-lg object-cover"
                                                        />
                                                    )}
                                                    <div className="min-w-0">
                                                        <p className="break-words font-semibold text-coffee-espresso">{item.name}</p>
                                                        <p className="text-sm text-gray-700">
                                                            ${item.price.toFixed(2)} each · Quantity {item.quantity}
                                                        </p>
                                                    </div>
                                                </div>
                                                <p className="shrink-0 font-bold text-coffee-espresso">
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </p>
                                            </article>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="rounded-lg border border-coffee-brown/30 bg-white p-4 text-coffee-espresso">
                                    Your order is empty.
                                </p>
                            )}
                        </section>

                        <form id="checkout-form" onSubmit={handlePlaceOrder}>
                            <section aria-labelledby="shipping-heading" className="rounded-xl border border-coffee-brown/30 bg-white p-4 shadow-sm sm:p-6">
                                <h2 id="shipping-heading" className="mb-4 flex items-center gap-2 text-xl font-semibold text-coffee-espresso sm:text-2xl">
                                    <FiMapPin aria-hidden="true" focusable="false" />
                                    Shipping Details
                                </h2>

                                {error && (
                                    <p id="checkout-error" role="alert" className="mb-4 rounded-lg border border-red-800 bg-red-50 p-3 font-semibold text-red-900">
                                        {error}
                                    </p>
                                )}

                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="shipping-address" className="mb-2 block font-semibold text-coffee-espresso">
                                            Shipping Address <span aria-hidden="true">(required)</span>
                                        </label>
                                        <textarea
                                            id="shipping-address"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            placeholder="123 Main Street, City, State 123"
                                            autoComplete="street-address"
                                            rows={3}
                                            required
                                            aria-invalid={Boolean(error && !formData.address.trim())}
                                            aria-describedby={error ? "checkout-error" : undefined}
                                            className="w-full rounded-lg border border-coffee-brown px-4 py-3 text-base text-coffee-espresso placeholder:text-gray-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-black"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="checkout-email" className="mb-2 flex items-center gap-2 font-semibold text-coffee-espresso">
                                            <FiMail aria-hidden="true" focusable="false" />
                                            Email <span aria-hidden="true">(required)</span>
                                        </label>
                                        <input
                                            id="checkout-email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            autoComplete="email"
                                            required
                                            aria-invalid={Boolean(error && !formData.email.trim())}
                                            aria-describedby={error ? "checkout-error" : undefined}
                                            className="w-full rounded-lg border border-coffee-brown px-4 py-3 text-base text-coffee-espresso placeholder:text-gray-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-black"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="checkout-phone" className="mb-2 flex items-center gap-2 font-semibold text-coffee-espresso">
                                            <FiPhone aria-hidden="true" focusable="false" />
                                            Phone Number <span aria-hidden="true">(required)</span>
                                        </label>
                                        <input
                                            id="checkout-phone"
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+1 (123) 456-7890"
                                            autoComplete="tel"
                                            required
                                            aria-invalid={Boolean(error && !formData.phone.trim())}
                                            aria-describedby={error ? "checkout-error" : undefined}
                                            className="w-full rounded-lg border border-coffee-brown px-4 py-3 text-base text-coffee-espresso placeholder:text-gray-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-black"
                                        />
                                    </div>
                                </div>
                            </section>
                        </form>
                    </div>

                    <aside aria-labelledby="order-summary-heading" className="min-w-0">
                        <div className="rounded-xl border border-coffee-brown/30 bg-white p-4 shadow-sm sm:p-6 lg:sticky lg:top-24">
                            <h2 id="order-summary-heading" className="mb-4 text-xl font-semibold text-coffee-espresso sm:text-2xl">
                                Order Summary
                            </h2>
                            <dl className="space-y-3">
                                <div className="flex justify-between gap-4">
                                    <dt className="text-coffee-espresso">Subtotal</dt>
                                    <dd className="font-medium text-coffee-espresso">${subtotal.toFixed(2)}</dd>
                                </div>
                                <div className="flex justify-between gap-4">
                                    <dt className="text-coffee-espresso">Shipping</dt>
                                    <dd className="font-medium text-coffee-espresso">
                                        {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                                    </dd>
                                </div>
                                <div className="flex justify-between gap-4">
                                    <dt className="text-coffee-espresso">Tax (10%)</dt>
                                    <dd className="font-medium text-coffee-espresso">${tax.toFixed(2)}</dd>
                                </div>
                                <div className="flex justify-between gap-4 border-t border-coffee-brown/30 pt-3 text-lg font-bold">
                                    <dt className="text-coffee-espresso">Total</dt>
                                    <dd className="text-coffee-espresso">${total.toFixed(2)}</dd>
                                </div>
                            </dl>

                            <button
                                type="submit"
                                form="checkout-form"
                                disabled={loading}
                                aria-busy={loading}
                                className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-coffee-black px-4 py-3 font-bold text-white transition-colors hover:bg-coffee-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-black disabled:cursor-wait disabled:opacity-80"
                            >
                                {loading ? (
                                    <span role="status" className="flex items-center justify-center gap-2">
                                        <FiLoader aria-hidden="true" focusable="false" className="animate-spin" />
                                        Placing order...
                                    </span>
                                ) : (
                                    "Place Order"
                                )}
                            </button>
                            <Link
                                to="/menu"
                                className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-lg border-2 border-coffee-black px-4 py-3 text-center font-bold text-coffee-black transition-colors hover:bg-coffee-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coffee-black"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
};

export default Checkout;
