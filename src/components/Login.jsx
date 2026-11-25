
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../services/authService'

function Login() {
    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)
            setError('')

            const data = await loginUser({ email, password })

            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.user))

            navigate('/')

        } catch (error) {
            setError(
                error.response?.data?.message ||
                'Login failed. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container-fluid min-vh-100">
            <div className="row min-vh-100">

                {/* Left Side */}
                <div className="col-lg-6 bg-primary text-white d-flex flex-column justify-content-center align-items-center p-5">
                    <h1 className="fw-bold display-4">
                        DentalCare
                    </h1>

                    <p className="fs-5 mt-3 text-center">
                        Your Smile, Our Priority
                    </p>

                    <div className="mt-4">
                        <i className="fa-solid fa-tooth display-1"></i>
                    </div>

                    <p className="mt-4 text-center opacity-75">
                        Smart Clinic Management System
                    </p>
                </div>

                {/* Right Side */}
                <div className="col-lg-6 d-flex justify-content-center align-items-center bg-light p-4">
                    <div
                        className="card border-0 shadow-lg rounded-4 p-4 w-100"
                        style={{ maxWidth: "450px" }}
                    >
                        <div className="card-body">

                            <h2 className="fw-bold mb-2">
                                Welcome Back!
                            </h2>

                            <p className="text-secondary mb-4">
                                Please login to your account
                            </p>

                            <form onSubmit={handleSubmit}>

                                {/* Email */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        className="form-control rounded-3 py-2"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Password */}
                                <div className="mb-3">
                                    <label className="form-label">
                                        Password
                                    </label>

                                    <div className="input-group">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            className="form-control rounded-start-3 py-2"
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                                        </button>
                                    </div>
                                </div>

                                {/* Error */}
                                {error && (
                                    <div className="alert alert-danger py-2">
                                        {error}
                                    </div>
                                )}

                                {/* Remember Me */}
                                <div className="form-check mb-4">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        id="rememberMe"
                                    />

                                    <label
                                        className="form-check-label"
                                        htmlFor="rememberMe"
                                    >
                                        Remember me
                                    </label>
                                </div>

                                {/* Login Button */}
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 py-2 rounded-3 fw-semibold"
                                    disabled={loading}
                                >
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
