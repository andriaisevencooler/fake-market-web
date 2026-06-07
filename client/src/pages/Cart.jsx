import React, {useEffect, useState} from 'react'

export default function Cart() {
    const [cart, setCart] = useState([])

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem('cart')) || []
        setCart(storedCart)
    }, [])

    const removeFromCart = (index) => {
        const updatedCart = cart.filter(product => product.id !== index)
        localStorage.setItem('cart', JSON.stringify(updatedCart))

        setCart(updatedCart)
    }

    const buyProducts = () => {
        const confirmed = window.confirm('Proceed with fake payment??')

        if (!confirmed) return;

        localStorage.removeItem('cart')
        setCart([])
        alert('Payment successful!')
    }

    const total = cart.reduce((acc, product) => acc + Number(product.price), 0)

    return (
        <div>
            <h1>Cart</h1>

            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    {cart.map(product => (
                        <div key={product.id}>
                            <h3>{product.name}</h3>
                            <p>Price: ${product.price}</p>
                            <button onClick={() => removeFromCart(product.id)}>Remove</button>
                        </div>
                    ))}
                    
                    <h2>Total: ${total}</h2>

                    <button onClick={buyProducts}>Buy Now</button>
                </>
            )}
        </div>
    )
}