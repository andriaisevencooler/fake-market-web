import React from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { useProducts } from '../contexts/ProductsContext.jsx'
import { useNavigate } from 'react-router-dom'

const FILE_URL = 'http://localhost:3000/api/products'

export default function AddProduct() {
    const { user } = useAuth()
    const { fetchProducts } = useProducts()

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        const product = {
            name: e.target.name.value,
            description: e.target.description.value,
            stock: e.target.stock.value,
            price: e.target.price.value,
            category: e.target.category.value,
            sellerId: user.id
        }

        try {
            const response = await fetch(FILE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(product)
            })

            if (!response.ok) {
                throw new Error('Failed to add product')
            }

            await fetchProducts()
            navigate('/')
        } catch (error) {
            console.error('Error adding product:', error)
            alert('Error adding product: ' + error.message)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add Product</h2>
            <input type="text" name="name" placeholder="Name" required />
            <input type="text" name="description" placeholder="Description" required />
            <input type="text" name="stock" placeholder="Stock" required />
            <input type="text" name="price" placeholder="Price" required />
            <input type="text" name="category" placeholder="Category" required />

            <button>Add Product</button>
        </form>
    )
}
