
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import  {useCart} from '../context/CartContext.jsx'
import { useAuth } from "../context/AuthContext.jsx";

function Nav() {

    const [menuOpen, setMenuOpen] = useState(false);
    const {cartCount, clearGuestCart} = useCart();
    const {user, signOut} = useAuth();
    const navigate = useNavigate();

    const linkClass = ({ isActive }) =>
        `relative py-2 text-sm font-medium
        transition-colors duration-300
        ${
            isActive
                ? "text-coffee-cream border-b-2 border-coffee-orange"
                : "text-coffee-cream/80 hover:text-coffee-cream"
        }`;

    const handleSignOut = () => {
        clearGuestCart();
        signOut();
        setMenuOpen(false);
        navigate("/signin");
    };

    const profileAvatar = user ? (
        <Link
            to="/profile"
            onClick={() => setMenuOpen(false)}
            aria-label={`Open profile for ${user.name}`}
            title="Profile"
            className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-coffee-orange font-bold text-white hover:ring-2 hover:ring-coffee-cream"
        >
            {user.profileImage ? (
                <img
                    src={user.profileImage}
                    alt=""
                    className="h-full w-full object-cover"
                />
            ) : (
                user.name?.trim()?.[0]?.toUpperCase() || "?"
            )}
        </Link>
    ) : null;

    return (

        <header className="
            fixed top-4 left-4 right-4 z-50
            bg-coffee-espresso/40
            backdrop-blur-xl
            rounded-2xl
            border border-coffee-cream/15
            overflow-hidden
        ">
            <div className="w-full px-4 sm:px-6">

                <div className="flex items-center justify-between h-20 gap-3">

                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={() => setMenuOpen(false)}
                        className="flex flex-col"
                    >
                        <span className="
                            font-display
                            text-xl sm:text-3xl
                            tracking-tight
                            text-coffee-cream
                            leading-none
                        ">
                            Your Coffee
                        </span>

                        <span className="
                            text-[10px]
                            tracking-[0.4em]
                            text-coffee-cream/80
                            mt-2 uppercase
                        ">
                            Shop
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        aria-label="Main navigation"
                        className="hidden md:flex items-center gap-10"
                    >

                        <NavLink to="/" end className={linkClass}>
                            Home
                        </NavLink>

                        <NavLink to="/menu" className={linkClass}>
                            Menu
                        </NavLink>

                    </nav>

                    {/* Right Section */}
                    <div className="flex items-center gap-3 sm:gap-6 shrink-0">

                        {/* Shopping Cart */}
                        <Link
                            to="/cart"
                            aria-label={
                                cartCount > 0
                                    ? `Shopping cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`
                                    : "Shopping cart, empty"
                            }
                            onClick={() => setMenuOpen(false)}
                            className="
                                text-coffee-cream
                                hover:text-coffee-cream/70
                                hover:scale-105
                                transition-all duration-300
                                motion-reduce:transform-none
                                relative
                            "
                        >
                            <FiShoppingCart size={23} aria-hidden="true" />
                            {
                                cartCount > 0 && <span aria-hidden="true" className="absolute -top-2 -right-2 bg-coffee-orange bg-red-600 text-coffee-cream text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>
                            }
                        </Link>

                        {/* Desktop Authentication */}
                        {user ? (
                            <div className="hidden md:flex items-center gap-3">
                                {profileAvatar}
                                <Link
                                    to="/profile"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-sm font-medium text-coffee-cream hover:text-coffee-cream/70"
                                >
                                    My Profile
                                </Link>
                                <button
                                    type="button"
                                    onClick={handleSignOut}
                                    className="
                                hidden md:block
                                bg-coffee-cream
                                text-coffee-espresso
                                px-6 py-3
                                text-sm font-medium
                                rounded-lg
                                hover:bg-coffee-cream/85
                                transition-colors duration-300
                            "
                                >
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/signin"
                                onClick={() => setMenuOpen(false)}
                                className="
                                    hidden md:block
                                    bg-coffee-cream
                                    text-coffee-espresso
                                    px-6 py-3
                                    text-sm font-medium
                                    rounded-lg
                                    hover:bg-coffee-cream/85
                                    transition-colors duration-300
                                "
                            >
                                Sign In
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            aria-controls="mobile-navigation"
                            className="
                                md:hidden
                                flex items-center justify-center
                                w-10 h-10
                                text-coffee-cream
                                hover:bg-coffee-cream/10
                                rounded-lg
                                transition-colors duration-300
                            "
                        >
                            {menuOpen ? (
                                <FiX size={25} />
                            ) : (
                                <FiMenu size={25} />
                            )}
                        </button>

                    </div>

                </div>

            </div>

            {/* Mobile Navigation */}
            {menuOpen && (

                <nav
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    className="
                        md:hidden
                        bg-transparent
                        border-t border-coffee-cream/15
                        px-4 py-5
                        max-h-[calc(100dvh-120px)]
                        overflow-y-auto
                    "
                >

                    <div className="flex flex-col gap-4">

                        <NavLink
                            to="/"
                            end
                            className={linkClass}
                            onClick={() => setMenuOpen(false)}
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/menu"
                            className={linkClass}
                            onClick={() => setMenuOpen(false)}
                        >
                            Menu
                        </NavLink>

                        <NavLink
                            to="/cart"
                            className={linkClass}
                            onClick={() => setMenuOpen(false)}
                        >
                            Cart
                        </NavLink>

                        <NavLink
                            to="/orders"
                            className={linkClass}
                            onClick={() => setMenuOpen(false)}
                        >
                            Orders
                        </NavLink>

                        {/* Mobile Authentication */}
                        <div className="
                            flex flex-col gap-3
                            pt-5 mt-2
                            border-t border-coffee-cream/15
                        ">
                            

                        {user ? (
                            <>
                                <div className="flex items-center gap-3">
                                    {profileAvatar}
                                    <p className="text-sm text-coffee-cream/80">
                                        Signed in as {user.name}
                                    </p>
                                </div>
                                <Link
                                    to="/profile"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-sm font-medium text-coffee-cream hover:text-coffee-cream/70"
                                >
                                    My Profile
                                </Link>
                                <button
                                    type="button"
                                    onClick={handleSignOut}
                                    className="w-full py-3 bg-coffee-cream text-coffee-espresso rounded-lg text-sm font-medium hover:bg-coffee-cream/85 transition-colors duration-300"
                                >
                                    Sign Out
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/signin"
                                    onClick={() => setMenuOpen(false)}
                                    className="w-full py-3 bg-coffee-cream text-coffee-espresso rounded-lg text-sm font-medium text-center hover:bg-coffee-cream/85 transition-colors duration-300"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/signup"
                                    onClick={() => setMenuOpen(false)}
                                    className="w-full py-3 border border-coffee-cream/40 text-coffee-cream rounded-lg text-sm font-medium text-center hover:bg-coffee-cream/10 transition-colors duration-300"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}

                    </div>
                    </div>

                </nav>

            )}

        </header>

    );
}

export default Nav;
