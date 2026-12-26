import React, { useState } from 'react'
import axios from 'axios'

export default function InputForm({ setIsOpen }) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isSignUp, setIsSignUp] = useState(false)
    const [error, setError] = useState("")

    const handleOnSubmit = async (e) => {
        e.preventDefault()
        setError("")

        const endpoint = isSignUp ? "signUp" : "login"

        try {
            const res = await axios.post(
                `http://localhost:5000/${endpoint}`,
                { email, password }
            )

            localStorage.setItem("token", res.data.token)
            localStorage.setItem("user", JSON.stringify(res.data.user))

            setIsOpen()
            window.location.reload()

        } catch (error) {
            if (error.response) {
                setError(error.response.data?.error || "Login failed.")
            } else {
                setError("Login/Signup API is not available. Backend setup is required.")
            }
        }
    }

    return (
        <form className='form' onSubmit={handleOnSubmit}>

            <div className='form-control'>
                <label>Email</label>
                <input
                    type="email"
                    className='input'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div className='form-control'>
                <label>Password</label>
                <input
                    type="password"
                    className='input'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            <button type='submit'>
                {isSignUp ? "Sign Up" : "Login"}
            </button>

            {error && <h6 className='error'>{error}</h6>}

            <p onClick={() => {
                setIsSignUp(pre => !pre)
                setError("")
            }}>
                {isSignUp
                    ? "Already have an account? Login"
                    : "Create new account"}
            </p>

        </form>
    )
}