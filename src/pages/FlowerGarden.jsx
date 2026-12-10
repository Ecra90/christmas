import { useEffect, useState } from "react";
import ChristmasLily from "../components/ChristmasLily";
import ChristmasRose from "../components/ChristmasRose";
import { Link } from "react-router-dom";

function FlowerGarden() {
    const [flowers, setFlowers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://127.0.0.1:5000/api/flowers")
            .then(response => response.json())
            .then(data => setFlowers(data))
            .catch(error => console.error("Flower API error:", error))
            .finally(() => setLoading(false));
    }, []);

    return (
        <main className="garden-page">
            <section className="garden-hero">
                <span className="eyebrow">A LITTLE WORLD OF BLOOMS</span>
                <h1>The Christmas <span>Flower Garden</span></h1>
                <p>
                    Every flower tells a story. Discover beautiful blooms
                    and create something unforgettable.
                </p>
            </section>

            <section className="garden-display">
                <div className="garden-flower">
                    <ChristmasLily />
                    <h3>White Lily</h3>
                    <p>Pure elegance and beauty</p>
                </div>

                <div className="garden-flower">
                    <ChristmasRose />
                    <h3>Red Rose</h3>
                    <p>A timeless symbol of love</p>
                </div>

                <div className="garden-flower">
                    <ChristmasRose />
                    <h3>Pink Rose</h3>
                    <p>Softness and affection</p>
                </div>
            </section>

            <section className="flower-catalogue">
                <span className="eyebrow">CHOOSE YOUR BLOOMS</span>
                <h2>Our Flower Collection</h2>

                {loading ? (
                    <p>Loading our beautiful flowers...</p>
                ) : (
                    <div className="catalogue-grid">
                        {flowers.map(flower => (
                            <div className="catalogue-card" key={flower.id}>
                                <span className="catalogue-icon">
                                    {flower.type === "lily" ? "🤍" : "🌹"}
                                </span>

                                <h3>{flower.name}</h3>
                                <p>{flower.description}</p>
                                <strong>KSh {flower.price}</strong>

                                <Link
                                    to="/bouquet"
                                    className="catalogue-button"
                                >
                                    Create Bouquet
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}

export default FlowerGarden;