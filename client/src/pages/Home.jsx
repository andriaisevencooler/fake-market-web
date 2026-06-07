import React, { useState, useEffect } from 'react'
import { useProducts } from '../contexts/ProductsContext'
import { useAuth } from '../contexts/AuthContext'

export default function Home() {
    const { products, fetchProducts } = useProducts()
    const { user } = useAuth()
    const [searchTerm, setSearchTerm] = useState('')
    const [filteredProducts, setFilteredProducts] = useState(products)

    useEffect(() => {
        setFilteredProducts(products)
    }, [products])

    const handleSearch = (e) => {
        const term = e.target.value
        setSearchTerm(term)

        if (term.trim() === '') {
            setFilteredProducts(products)
        } else {
            setFilteredProducts(
                products.filter(p => p.name.toLowerCase().includes(term.toLowerCase()))
            )
        }
    }

    const deleteProduct = async (id) => {
        try {
            const confirmDelete = window.confirm("Are you sure you want to delete this product?")

            if (!confirmDelete) return

            await fetch(`http://localhost:3000/api/products/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ sellerId: user.id })
            })

            await fetchProducts()
        } catch (error) {
            console.error(error)
        }
    }
    const addToCart = async (product) => {
        const cart = JSON.parse(localStorage.getItem("cart")) || []
        cart.push(product)

        localStorage.setItem("cart", JSON.stringify(cart))

        alert("Product added to cart!")
    }
    return (
        <div className='w-full h-[91.5%] bg-lime-700 p-4 text-white flex flex-col gap-5'>
            <div className='h-[10%] w-full flex flex-col gap-3'>
                <h1 className='text-2xl'>Products</h1>

                <input
                    type="text"
                    placeholder="Search products by name..."
                    value={searchTerm}
                    onChange={handleSearch}
                    className='outline-0 p-2 border-2 rounded-lg'
                />
            </div>

            <ul className='grid grid-rows-3 grid-cols-4 snap-y'>
                {!filteredProducts || filteredProducts.length === 0 ? (
                    <h2>No products found.</h2>
                ) : (
                    filteredProducts.map((product) => (
                        <div key={product.id} className='p-4 flex flex-col justify-center align-middle gap-2'>
                            <h3 className='text-3xl'>{product.name}</h3>

                            <p>{product.description}</p>

                            <p>${product.price}</p>

                            <p>Stock: {product.stock}</p>

                            <p>Category: {product.category}</p>

                            <button onClick={() => addToCart(product)} className='cursor-pointer'>Add to Cart</button>

                            {user?.id === product.sellerId && (
                                <button
                                    onClick={() =>
                                        deleteProduct(product.id)
                                    }
                                    className='cursor-pointer'
                                >
                                    Delete Product
                                </button>
                            )}
                        </div>
                    ))
                )}
            </ul>
        </div>
    )
}
