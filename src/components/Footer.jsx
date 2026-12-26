
import React from "react";
import { Link } from "react-router-dom";

function Footer() {

    const linkStyle =
        "inline-block text-coffee-cream/75 hover:text-coffee-cream hover:translate-x-1 transition-all duration-300 motion-reduce:transition-none motion-reduce:transform-none";

    return (
        <footer className="block w-full shrink-0 bg-coffee-espresso text-coffee-cream border-t border-coffee-brown">

            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-6">

               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
                    {/* Brand */}
                    <div>

                        <Link to="/" className="inline-flex flex-col">

                            <span className="font-display text-3xl tracking-tight leading-none">
                                Your Coffee
                            </span>

                            <span className="text-[10px] tracking-[0.4em] uppercase mt-2">
                                Shop
                            </span>

                        </Link>

                        <p className="mt-6 max-w-xs text-sm text-coffee-cream/70 leading-relaxed">
                            Fresh coffee, every day with a smile!
                        </p>

                    </div>

                    {/* Quick Links */}
                    <nav aria-label="Footer navigation">

                        <h4 className="text-xs font-semibold uppercase tracking-[0.2em] mb-6">
                            Explore
                        </h4>

                        <ul className="space-y-4 text-sm">

                            <li>
                                <Link to="/" className={linkStyle}>
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link to="/menu" className={linkStyle}>
                                    Menu
                                </Link>
                            </li>

                            <li>
                                <Link to="/cart" className={linkStyle}>
                                    Cart
                                </Link>
                            </li>

                            <li>
                                <Link to="/orders" className={linkStyle}>
                                    Orders
                                </Link>
                            </li>

                        </ul>

                    </nav>

                    {/* Contact Information */}
                    <div>

                        <h4 className="text-xs font-semibold uppercase tracking-[0.2em] mb-6">
                            Contact
                        </h4>

                        <address className="not-italic text-sm text-coffee-cream/75 leading-relaxed space-y-4">

                            <p>
                                123 Coffee Street
                                <br />
                                Brew City
                            </p>

                            <p>
                                <a
                                    href="tel:+15551234567"
                                    className={linkStyle}
                                >
                                    1 (555) 123-4567
                                </a>
                            </p>

                            <p>
                                <a
                                    href="mailto:info@yourcoffee.com"
                                    className={`${linkStyle} break-all`}
                                >
                                    info@yourcoffee.com
                                </a>
                            </p>

                        </address>

                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="mt-12 pt-6 border-t border-coffee-cream/15 flex flex-col sm:flex-row items-center justify-between gap-5">

                    <p className="text-xs text-coffee-cream/65 text-center sm:text-left">
                        &copy; {new Date().getFullYear()} Your Coffee Shop.
                        All rights reserved.
                    </p>

                </div>

            </div>

        </footer>
    );
}

export default Footer;
