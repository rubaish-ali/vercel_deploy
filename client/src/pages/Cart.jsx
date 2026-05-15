import React, { useState, useEffect } from 'react';

export default function Cart() {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    const removeItem = (id) => {
        const updatedCart = cartItems.filter(item => item.id !== id);
        setCartItems(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    const getTotalPrice = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.category), 0);
    };

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            alert('Cart is empty!');
            return;
        }
        alert('Proceeding to checkout...');
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold mb-8" style={{ color: '#6367FF' }}>
                    Shopping Cart
                </h1>

                {cartItems.length === 0 ? (
                    <div className="bg-white p-8 rounded-lg text-center">
                        <p className="text-gray-500 text-lg">Your cart is empty</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <div className="space-y-3">
                                {cartItems.map(item => (
                                    <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition">
                                        <div className="flex gap-4">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-20 h-20 object-cover rounded"
                                            />
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold text-gray-800 mb-1">{item.name}</h3>
                                                <p className="text-gray-600 text-sm mb-2">${item.price}</p>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-gray-600">Qty: {item.category}</span>

                                                </div>
                                            </div>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-red-500 hover:text-red-700 font-semibold"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-white p-6 rounded-lg shadow-md sticky top-8">
                                <h2 className="text-lg font-bold mb-4" style={{ color: '#6367FF' }}>Order Summary</h2>
                                <div className="space-y-3 mb-6 border-b pb-4">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Subtotal:</span>
                                        <span>${getTotalPrice().toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Shipping:</span>
                                        <span>Free</span>
                                    </div>
                                </div>
                                <div className="flex justify-between text-xl font-bold mb-6" style={{ color: '#6367FF' }}>
                                    <span>Total:</span>
                                    <span>${getTotalPrice().toFixed(2)}</span>
                                </div>
                                <button
                                    onClick={handleCheckout}
                                    className="w-full py-3 text-white font-bold rounded-lg transition hover:opacity-90"
                                    style={{ backgroundColor: '#6367FF' }}
                                >
                                    Proceed to Checkout
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}