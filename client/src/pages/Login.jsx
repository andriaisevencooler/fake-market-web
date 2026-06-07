import React from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
    const { login } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()

        const email = e.target.email.value
        const password = e.target.password.value

        login(email, password)
        e.target.reset()
    }
    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input type="email" name="email" placeholder="Email" required />
            <input type="password" name="password" placeholder="Password" required />
            <button>Submit</button>
        </form>
    )
}
