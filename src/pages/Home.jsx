import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ChristmasCat from "../components/ChristmasCat";

function Home() {
    const [countdown, setCountdown] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const fetchCountdown = async () => {
            try {
                const response = await fetch("http://127.0.0.1:5000/api/christmas");
                const data = await response.json();
                setCountdown(data);
            } catch (error) {
                console.error("Could not load Christmas countdown:", error);
            }
        };

        fetchCountdown();
        const timer = setInterval(fetchCountdown, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <main className="home">
            <section className="hero">
                <div className="hero-content">
                    <span className="eyebrow">✨ THE MOST MAGICAL TIME OF THE YEAR ✨</span>

                    <h1>
                        Welcome to <br />
                        <span>Christmas Wonderland</span>
                    </h1>

                    <p>
                        Where magical moments bloom, wishes come true,
                        and every Christmas feels like a fairytale.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/garden" className="primary-button">
                            Explore the Garden
                        </Link>

                        <Link to="/bouquet" className="secondary-button">
                            Create a Bouquet
                        </Link>
                    </div>
                </div>

                <div className="hero-decoration">
                    <div className="christmas-tree">🎄</div>
                    <div className="tree-caption">A little magic lives here</div>
                </div>
            </section>

            <section className="countdown-section">
                <h2>Christmas Is Coming</h2>
                <p>Let the magic begin...</p>

                <div className="countdown">
                    <div>
                        <strong>{countdown.days}</strong>
                        <span>Days</span>
                    </div>

                    <div>
                        <strong>{countdown.hours}</strong>
                        <span>Hours</span>
                    </div>

                    <div>
                        <strong>{countdown.minutes}</strong>
                        <span>Minutes</span>
                    </div>

                    <div>
                        <strong>{countdown.seconds}</strong>
                        <span>Seconds</span>
                    </div>
                </div>
            </section>

            <section className="cat-section">
                <div>
                    <span className="eyebrow">YOUR LITTLE FESTIVE FRIEND</span>
                    <h2>Meet Your Christmas Companion</h2>
                    <p>
                        A tiny friend bringing smiles, warmth and Christmas
                        cheer to your wonderland.
                    </p>
                </div>

                <ChristmasCat />
            </section>

            <section className="experience-section">
                <h2>Discover the Magic</h2>
                <p>Something beautiful is waiting for you.</p>

                <div className="experience-cards">
                    <Link to="/garden" className="experience-card">
                        <span>🌹</span>
                        <h3>Flower Garden</h3>
                        <p>Explore beautiful roses and elegant lilies.</p>
                    </Link>

                    <Link to="/bouquet" className="experience-card">
                        <span>💐</span>
                        <h3>Bouquet Studio</h3>
                        <p>Create a bouquet made with love.</p>
                    </Link>

                    <Link to="/wishes" className="experience-card">
                        <span>🎁</span>
                        <h3>Christmas Wishes</h3>
                        <p>Share happiness and heartfelt wishes.</p>
                    </Link>
                </div>
            </section>

            <footer className="footer">
                <p>Made with ❤️ and Christmas magic.</p>
                <p>© 2026 Christmas Wonderland</p>
            </footer>
        </main>
    );
}

export default Home;