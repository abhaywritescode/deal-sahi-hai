import Navbar from "../components/Navbar";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

function Login() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [error, setError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        try {
            setError(false);

            const res = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data),
                credentials: 'include'
            });

            const json = await res.json();

            if (res.ok) {
                navigate('/', { replace: true });
            } else {
                throw new Error(json.message);
            }
        } catch (err) {
            setError(true);
            setErrorMessage(err.message);
        }
    };

    return (
        <>
            <Navbar />

            <main className="d-flex align-items-center justify-content-center vh-100">
                <form className="p-5 border rounded bg-light" onSubmit={handleSubmit(onSubmit)} id="queryForm">
                    <h1 className="text-primary mb-3 text-center">Login</h1>

                    {error && <div className="alert alert-danger">{errorMessage}</div>}

                    <div className="mb-3">
                        <label className="form-label">Email address</label>
                        <input className="form-control" {...register("email", { required: "Email is required.", pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address." } })}/>
                        {errors.email && <p className="text-danger">{errors.email.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" className="form-control" {...register("password", { required: "Password is required." })}/>
                        {errors.password && <p className="text-danger">{errors.password.message}</p>}
                    </div>

                    <button type="submit" className="btn btn-primary w-100">Login</button>
                </form>
            </main>

            <Footer />
        </>
    );
}

export default Login;