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

            <main className="container py-5 min-vh-100">
                {/* Centered, compact tracking form */}
                <div className="row justify-content-center mb-5">
                    <div className="col-lg-8">
                        <div className="text-center mb-4">
                            <h1 className="fw-semibold text-primary mb-1">Track New Product</h1>
                            <p className="text-muted mb-0">
                                Paste an Amazon product link below to monitor its price.
                            </p>
                        </div>

                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {errorMessage}
                            </div>
                        )}

                        <form
                            className="card shadow-sm border-0 bg-light"
                            onSubmit={handleSubmit(onSubmit)}
                        >
                            <div className="card-body p-4">
                                <label htmlFor="productUrl" className="form-label fw-medium">
                                    Product URL
                                </label>
                                <div className="d-flex gap-2">
                                    <input
                                        id="productUrl"
                                        type="text"
                                        placeholder="https://www.amazon.in/dp/..."
                                        className={`form-control ${errors.url ? "is-invalid" : ""}`}
                                        {...register("url", {
                                            required: "URL is required.",
                                            pattern: {
                                                value: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
                                                message: "Invalid URL",
                                            }
                                        })}
                                    />
                                    <button type="submit" className="btn btn-primary px-4 flex-shrink-0">
                                        Track
                                    </button>
                                </div>
                                {errors.url && (
                                    <div className="text-danger small mt-2">
                                        {errors.url.message}
                                    </div>
                                )}
                            </div>
                        </form>
                    </div>
                </div>

                {/* Section Header */}
                <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                    <h5 className="mb-0 fw-semibold">Products Currently Tracking</h5>
                    <span className="badge text-bg-secondary rounded-pill">
                        {products.length}
                    </span>
                </div>

                {/* Responsive Card Grid */}
                {products.length === 0 ? (
                    <div className="text-center text-muted py-5 border rounded bg-light">
                        No products tracked yet. Paste a URL above to get started.
                    </div>
                ) : (
                    <div className="row row-cols-1 row-cols-md-2 g-3">
                        {products.map((product) => {
                            const diff = product.currentPrice - product.originalPrice;
                            const isDropped = diff < 0;
                            const isIncreased = diff > 0;

                            return (
                                <div className="col" key={product.id ?? product.asin ?? product.url}>
                                    <div className="card h-100">
                                        <div className="card-body d-flex flex-column justify-content-between">
                                            <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                                                <h6 className="card-title mb-0 text-truncate" title={product.name}>
                                                    <a
                                                        href={product.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-decoration-none stretched-link"
                                                    >
                                                        {product.name}
                                                    </a>
                                                </h6>

                                                {isDropped && (
                                                    <span className="badge text-bg-success flex-shrink-0">
                                                        -₹{Math.abs(diff).toLocaleString("en-IN")}
                                                    </span>
                                                )}
                                                {isIncreased && (
                                                    <span className="badge text-bg-danger flex-shrink-0">
                                                        +₹{diff.toLocaleString("en-IN")}
                                                    </span>
                                                )}
                                                {!isDropped && !isIncreased && (
                                                    <span className="badge text-bg-light text-muted border flex-shrink-0">
                                                        No change
                                                    </span>
                                                )}
                                            </div>

                                            <div className="d-flex align-items-baseline justify-content-between pt-2 border-top">
                                                <div>
                                                    <span className="text-muted small d-block">Current Price</span>
                                                    <span
                                                        className={`fs-4 fw-bold ${isDropped ? "text-success" : "text-dark"
                                                            }`}
                                                    >
                                                        ₹{Number(product.currentPrice).toLocaleString("en-IN")}
                                                    </span>
                                                </div>

                                                <div className="text-end">
                                                    <span className="text-muted small d-block">Original</span>
                                                    <span
                                                        className={`text-muted ${isDropped ? "text-decoration-line-through" : ""
                                                            }`}
                                                    >
                                                        ₹{Number(product.originalPrice).toLocaleString("en-IN")}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>

            <Footer />
        </>
    );
}

export default Dashboard;