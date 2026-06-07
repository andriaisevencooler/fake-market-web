import React from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function Register() {
    const { register } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()

        const username = e.target.username.value
        const email = e.target.email.value
        const password = e.target.password.value

        register(username, email, password)
        e.target.reset()
    }
    return (
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>
            <input type="text" name="username" placeholder="Username" required />
            <input type="email" name="email" placeholder="Email" required />
            <input type="password" name="password" placeholder="Password" required />
            <button>Submit</button>
        </form>
    )
}
