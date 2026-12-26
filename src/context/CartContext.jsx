import {createContext, useContext, useState, useEffect} from 'react'
import {useAuth} from './AuthContext.jsx'

const CartContext = createContext();
const CARTS_STORAGE_KEY = 'cartsByUser';

function getOwnerKey(user) {
    return user
        ? `user:${user.id || user.email.toLowerCase()}`
        : 'guest';
}

export function CartProvider({children}) {
const {user} = useAuth();
const ownerKey = getOwnerKey(user);

const [carts, setCarts] = useState(() => {
    try {
        const savedCarts = localStorage.getItem(CARTS_STORAGE_KEY);
        if (savedCarts) {
            const parsedCarts = JSON.parse(savedCarts);
            if (parsedCarts && typeof parsedCarts === 'object' && !Array.isArray(parsedCarts)) {
                return parsedCarts;
            }
            throw new Error('Saved cart data must be an object');
        }

        const legacyCart = localStorage.getItem('cartItems');
        if (user && legacyCart) {
            const parsedCart = JSON.parse(legacyCart);
            if (Array.isArray(parsedCart)) {
                return { [ownerKey]: parsedCart };
            }
            throw new Error('Saved cart data must be an array');
        }
    } catch (error) {
        console.error('Error loading saved carts:', error);
    }

    return {};
});
    
    useEffect(() => {
        localStorage.setItem(CARTS_STORAGE_KEY, JSON.stringify(carts));
    }, [carts]);

    const cartItems = Array.isArray(carts[ownerKey]) ? carts[ownerKey] : [];

    function updateCart(updateItems) {
        setCarts((savedCarts) => ({
            ...savedCarts,
            [ownerKey]: updateItems(savedCarts[ownerKey] || []),
        }));
    }

    function addToCart(product){
        updateCart((prevItems)=>{
            const existingItem = prevItems.find((item) => item.id === product.id);
            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevItems, { ...product, quantity: 1 }];
        });
    }

    function changeQuantity(productId, amount) {
        updateCart((items) =>
            items.map((item) =>
                item.id === productId
                    ? { ...item, quantity: Math.max(1, item.quantity + amount) }
                    : item
            )
        );
    }

    function removeFromCart(productId) {
        updateCart((items) => items.filter((item) => item.id !== productId));
    }

    

    function clearGuestCart() {
        setCarts((savedCarts) => ({ ...savedCarts, guest: [] }));
    }

    function clearCart() {
        setCarts((savedCarts) => ({ ...savedCarts, [ownerKey]: [] }));
    }

    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, changeQuantity, removeFromCart, clearGuestCart, clearCart, cartCount}}>
            {children}

        </CartContext.Provider>
    )
}
export function useCart() {

    return useContext(CartContext);
}