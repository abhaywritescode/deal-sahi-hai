import Navbar from "../components/Navbar";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Footer from "../components/Footer";

function Register() {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const onSubmit = async (data) => {
        try {
            setSuccess(false);
            setError(false);

            const res = await fetch('http://localhost:3000/register', {
                method: 'POST',
                'headers': {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const json = await res.json();

            if (res.ok) {
                setSuccess(true);
                reset();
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

            <main className="d-flex justify-content-center align-items-center vh-100">
                <form className="p-5 border rounded bg-light" onSubmit={handleSubmit(onSubmit)} id="queryForm">

                    <h1 className="mb-3 text-primary text-center">Register</h1>

                    {success && (
                        <div className="alert alert-success">You have successfully registered, now you can login.</div>
                    )}
                    {error && (
                        <div className="alert alert-danger">{errorMessage}</div>
                    )}

                    <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input className="form-control"
                            {...register("fullName", { required: "Full name is required.", maxLength: { value: 255, message: "Full name cannot be longer than 255 characters." } })}/>
                        {errors.fullName && <p className="text-danger">{errors.fullName.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Email address</label>
                        <input className="form-control"
                            {...register("email", { required: "Email is required.", pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address." } })}/>
                        {errors.email && <p className="text-danger">{errors.email.message}</p>}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" className="form-control"
                            {...register("password", { required: "Password is required.", minLength: { value: 8, message: "Password must be at least 8 characters long." } })}/>
                        {errors.password && <p className="text-danger">{errors.password.message}</p>}
                    </div>

                    <div className="mb-3 form-check">
                        <input type="checkbox" className="form-check-input"
                            {...register("check", { required: "You must accept the terms of service and privacy policy." })}/>
                        <label className="form-check-label">I agree to the terms of service and privacy policy.</label>
                        {errors.check && <div className="text-danger">{errors.check.message}</div>}
                    </div>

                    <button type="submit" className="btn btn-primary w-100">Register</button>

                </form>
            </main>

            <Footer />
        </>
    );
}

export default Register;