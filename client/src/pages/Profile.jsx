import React, {useEffect, useState} from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function Profile() {
    const {user, logout} = useAuth()

    const [products, setProducts] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [filteredProducts, setFilteredProducts] = useState([])

    useEffect(() => {
        async function fetchUserProducts() {
            try {
                const response = await fetch(`http://localhost:3000/api/products/seller/${user.id}`)

                const data = await response.json()
                setProducts(data)
                setFilteredProducts(data)
            } catch (error) {
                console.error('Error fetching user products:', error)
            }
        }
        fetchUserProducts()
    }, [user.id])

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

    return (
        <div>
            <h1>Profile</h1>

            <h2>Welcome, {user?.username}!</h2>
            <h2>Your email: {user?.email}</h2>

            <button onClick={logout}>Logout</button>

            <h2>Your Products</h2>

            <input 
                type="text" 
                placeholder="Search your products by name..." 
                value={searchTerm}
                onChange={handleSearch}
                style={{ marginTop: '10px', padding: '8px', width: '300px' }}
            />

            {filteredProducts.length === 0 ? (
                <p>You have no products listed.</p>
            ) : (
                filteredProducts.map(product => (
                    <div key={product.id}>
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                        <p>Price: ${product.price}</p>
                    </div>
                ))
            )}
        </div>
    )
}
