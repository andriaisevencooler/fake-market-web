import React, { useContext, createContext, useState, useEffect } from 'react'

const ProductsContext = createContext()
export const useProducts = () => useContext(ProductsContext)

const FILE_URL = 'http://localhost:3000/api/products'

export default function ProductsProvider({ children }) {
    const [products, setProducts] = useState([])

    const fetchProducts = async () => {
        try {
            const response = await fetch(FILE_URL)

            if (!response.ok) {
                throw new Error('Failed to fetch products')
            }

            const data = await response.json()
            setProducts(Array.isArray(data) ? data : [])
        } catch (error) {
            console.error('Error fetching products:', error)
            setProducts([])
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    return (
        <ProductsContext.Provider value={{ products, fetchProducts }}>
            {children}
        </ProductsContext.Provider>
    )
}