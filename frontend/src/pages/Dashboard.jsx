import { useEffect, useState } from "react";
import isAuthenticated from "../utils/isAuthenticated";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { set, useForm } from "react-hook-form";

function Dashboard() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [error, setError] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        (async () => {
            if (!await isAuthenticated()) {
                navigate("/register", { replace: true });
                return;
            }

            const res = await fetch("http://localhost:3000/dashboard", { credentials: "include" });
            const json = await res.json();
            setProducts(JSON.parse(json));
        })();
    }, []);

    const onSubmit = async (data) => {
        setError(false);

        try {
            const res = await fetch("http://localhost:3000/dashboard/track", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data),
                credentials: "include"
            });
            if (res.ok) {
                window.location.reload();
            } else {
                const json = await res.json();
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

            <main className="container min-vh-100 mt-5">
                    <h1 className="mb-3 text-center text-primary">Track New Product</h1>
                    {error && <div className="alert alert-danger">{errorMessage}</div>}
                    <form className="mb-5 border rounded p-5 bg-light" onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <label className="form-label">Product URL</label>
                            <input type="text" className="form-control" {...register("url", {
                                required: "URL is required.",
                                pattern: { value: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/, message: "Invalid URL" },
                                maxLength: { value: 255, message: "URL cannot be more than 255 characters." }
                            })} />
                            {errors.url && <p className="text-danger">{errors.url.message}</p>}
                        </div>
                        <button type="submit" className="btn btn-primary w-100">Track</button>
                    </form>

                    <h5 className="mb-3 text-muted">Products Currently Tracking:</h5>
                    <div className="row gap-3">
                        {products.map((product) => (
                            <div className="border rounded p-3" style={{ width: "650px" }}>
                                <h5 className="text-truncate"><a href={product.url} className="text-decoration-none">{product.name}</a></h5>
                                <p className="mb-1"><b>Original:</b> ₹{product.originalPrice}</p>
                                <p className="mb-0"><b>Current:</b> ₹{product.currentPrice}</p>
                            </div>
                        ))}
                    </div>
            </main>

            <Footer />
        </>
    );
}

export default Dashboard;