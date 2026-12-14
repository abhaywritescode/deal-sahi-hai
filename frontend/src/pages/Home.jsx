import Navbar from "../components/Navbar";
import priceOverTime from "../assets/price_over_time.png";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

function Home() {
    return (
        <>
            <Navbar />

            {/* HERO */}
            <section className="container py-5 d-flex justify-content-center align-items-center" style={{height: '80vh'}}>
                <div className="row">
                    <div className="col-lg-6">
                        <h1>Track Amazon Prices.</h1>
                        <h1 className="text-primary mb-4">Buy at the perfect time.</h1>
                        <p className="text-muted mb-4">
                            DealSahiHai automatically monitors Amazon products,
                            tracks price history, analyzes trends, and alerts
                            you when prices drop. Stop checking product pages
                            every day and start shopping smarter.
                        </p>

                        <div className="d-flex flex-wrap gap-3 mb-4">
                            <Link className="btn btn-primary btn-lg" to="/dashboard">Start Tracking Free</Link>
                            <a className="btn btn-secondary btn-lg" href="#howItWorks">See How It Works</a>
                        </div>

                        <div className="text-muted">
                            <i class="bi bi-check2"></i> Price History
                            <span className="mx-3"><i class="bi bi-check2"></i> Smart Alerts</span>
                            <i class="bi bi-check2"></i> Trend Analysis
                        </div>
                    </div>

                    <div className="col-lg-6 text-center mt-5 mt-lg-0">
                        <img src={priceOverTime} alt="[Price Over Time]" className="img-fluid" />
                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className="border-top border-bottom py-4 bg-light">
                <div className="container">
                    <div className="row text-center">
                        <div className="col-md-4">
                            <h3 className="text-primary">24/7</h3>
                            <p className="text-muted mb-0">Product Monitoring</p>
                        </div>
                        <div className="col-md-4">
                            <h3 className="text-primary">100%</h3>
                            <p className="text-muted mb-0">Automated Tracking</p>
                        </div>
                        <div className="col-md-4">
                            <h3 className="text-primary">0 min</h3>
                            <p className="text-muted mb-0">Manual Checking Required</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHY USE */}
            <section className="py-5 bg-light" id="whyUseDealSahiHai">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2>Why Use DealSahiHai?</h2>
                        <p className="text-muted">Everything you need to buy products at the right price.</p>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <h4>📉 Price Drop Alerts</h4>
                                    <p className="text-muted">Receive alerts when prices fall below your desired target price.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <h4>📊 Historical Price Data</h4>
                                    <p className="text-muted">Understand how product prices change over time before making a purchase.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <h4>📈 Trend Analysis</h4>
                                    <p className="text-muted">Know whether the current price is genuinely good or likely to drop again.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <h4>⚡ Automatic Tracking</h4>
                                    <p className="text-muted">We continuously monitor products so you don't have to refresh Amazon pages.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <h4>🎯 Buy Smarter</h4>
                                    <p className="text-muted">Make informed purchasing decisions using real pricing data.</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <h4>💰 Save Money</h4>
                                    <p className="text-muted">Never miss major discounts and seasonal price drops again.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="py-5" id="howItWorks">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2>Start Tracking in Under 30 Seconds</h2>
                        <p className="text-muted">No extensions. No complicated setup.</p>
                    </div>

                    <div className="row text-center">
                        <div className="col-md-4">
                            <h1 className="text-primary mb-3">1</h1>
                            <h4>Paste Amazon Link</h4>
                            <p className="text-muted">Copy the URL of any Amazon product you want to monitor.</p>
                        </div>

                        <div className="col-md-4">
                            <h1 className="text-primary mb-3">2</h1>
                            <h4>Set Your Target Price</h4>
                            <p className="text-muted">Choose the price you're comfortable paying.</p>
                        </div>

                        <div className="col-md-4">
                            <h1 className="text-primary mb-3">3</h1>
                            <h4>Get Instant Alerts</h4>
                            <p className="text-muted">We'll notify you when the product reaches your desired price.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* COMPARISON */}
            <section className="py-5 bg-light" id="features">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2>Manual Tracking vs DealSahiHai</h2>
                        <p className="text-muted">Why waste time checking prices every day?</p>
                    </div>

                    <div className="table-responsive">
                        <table className="table table-bordered table-hover align-middle">
                            <thead className="table-primary">
                                <tr>
                                    <th>Feature</th>
                                    <th>Manual Tracking</th>
                                    <th>DealSahiHai</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Automatic Monitoring</td>
                                    <td>❌</td>
                                    <td>✅</td>
                                </tr>
                                <tr>
                                    <td>Price History Graphs</td>
                                    <td>❌</td>
                                    <td>✅</td>
                                </tr>
                                <tr>
                                    <td>Target Price Alerts</td>
                                    <td>❌</td>
                                    <td>✅</td>
                                </tr>
                                <tr>
                                    <td>Trend Analysis</td>
                                    <td>❌</td>
                                    <td>✅</td>
                                </tr>
                                <tr>
                                    <td>Time Required</td>
                                    <td>Hours Every Month</td>
                                    <td>0 Minutes</td>
                                </tr>
                                <tr>
                                    <td>Know If It's A Good Deal</td>
                                    <td>Maybe</td>
                                    <td>Absolutely</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-5">
                <div className="container-fluid">
                    <div className="bg-primary text-white p-5 text-center">
                        <h2 className="mb-3">Ready to Save Money?</h2>
                        <p className="mb-4">Start tracking your favourite Amazon products today.</p>
                        <Link className="btn btn-light btn-lg" to="/register">Track Your First Product</Link>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-5" id="faqs">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2>Frequently Asked Questions</h2>
                    </div>

                    <div className="accordion" id="faqAccordion">
                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">Is DealSahiHai free to use?</button>
                            </h2>
                            <div id="faq1" className="accordion-collapse collapse show">
                                <div className="accordion-body">Yes. You can start tracking products without any upfront cost.</div>
                            </div>
                        </div>

                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">How often are prices updated?</button>
                            </h2>
                            <div id="faq2" className="accordion-collapse collapse">
                                <div className="accordion-body">Prices are monitored continuously throughout the day.</div>
                            </div>
                        </div>

                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">Can I track multiple products?</button>
                            </h2>
                            <div id="faq3" className="accordion-collapse collapse">
                                <div className="accordion-body">Absolutely. You can track multiple products from your dashboard.</div>
                            </div>
                        </div>

                        <div className="accordion-item">
                            <h2 className="accordion-header">
                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">Do I need a browser extension?</button>
                            </h2>
                            <div id="faq4" className="accordion-collapse collapse">
                                <div className="accordion-body">No. Just paste the Amazon product link and we'll handle the rest.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}

export default Home;