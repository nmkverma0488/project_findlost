import React from "react"
import "../App.css"
const Home = () => {
    return (
        <div className="home">
            <nav className="navbar">
                <h2>FindLost</h2>
                <div>
                    <a href="/">Home</a>
                    <a href="#lost">Lost Items</a>
                    <a href="#found">Found Items</a>
                    <button>Login</button>
                </div>
            </nav>

            <section className="hero">
                <h1>Lost Something? Find It Here!</h1>
                <p>
                    A simple platform to report lost items and help people
                    find their missing belongings.
                </p>

                <div className="hero-buttons">
                    <button>Report Lost Item</button>
                    <button>Report Found Item</button>
                </div>
            </section>

            <section className="features">
                <h2>How FindLost Works</h2>

                <div className="cards">
                    <div className="card">
                        <h3>Report Lost</h3>
                        <p>Submit details about your missing item.</p>
                    </div>

                    <div className="card">
                        <h3>Report Found</h3>
                        <p>Help someone by reporting an item you found.</p>
                    </div>

                    <div className="card">
                        <h3>Get Connected</h3>
                        <p>Connect with people to recover your belongings.</p>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home