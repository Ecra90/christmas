import { useEffect, useState } from "react";
import Bouquet from "../components/Bouquet";

function BouquetStudio() {
    const [flowers, setFlowers] = useState([]);
    const [quantities, setQuantities] = useState({});
    const [message, setMessage] = useState("");
    const [customer, setCustomer] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [notice, setNotice] = useState("");

    useEffect(() => {
        fetch("http://127.0.0.1:5000/api/flowers")
            .then(response => {
                if (!response.ok) throw new Error("Could not load flowers");
                return response.json();
            })
            .then(data => setFlowers(data))
            .catch(error => console.error(error))
            .finally(() => setLoading(false));
    }, []);

    const updateQuantity = (id, amount) => {
        setQuantities(previous => ({
            ...previous,
            [id]: Math.max(0, Math.min(20, (previous[id] || 0) + amount))
        }));
    };

    const selectedFlowers = flowers.map(flower => ({
        ...flower,
        quantity: quantities[flower.id] || 0
    }));

    const totalItems = selectedFlowers.reduce(
        (sum, flower) => sum + flower.quantity,
        0
    );

    const totalPrice = selectedFlowers.reduce(
        (sum, flower) => sum + flower.price * flower.quantity,
        0
    );

    const createBouquet = async () => {
        if (totalItems === 0) {
            setNotice("Please select at least one flower.");
            return;
        }

        if (!customer.trim()) {
            setNotice("Please enter your name.");
            return;
        }

        setSubmitting(true);
        setNotice("");

        try {
            const response = await fetch(
                "http://127.0.0.1:5000/api/bouquets",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        customer,
                        flowers: selectedFlowers
                            .filter(flower => flower.quantity > 0)
                            .map(flower => ({
                                id: flower.id,
                                name: flower.name,
                                quantity: flower.quantity,
                                price: flower.price
                            })),
                        message,
                        total: totalPrice
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Could not create bouquet.");
            }

            setNotice("🎉 Your bouquet has been created successfully!");

        } catch (error) {
            setNotice(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="bouquet-page">

            <section className="bouquet-heading">
                <span className="eyebrow">MADE WITH LOVE</span>
                <h1>Create Your <span>Dream Bouquet</span></h1>
                <p>Choose your favourite flowers and create something magical.</p>
            </section>

            <section className="bouquet-workspace">

                <div className="flower-selector">
                    <h2>Choose Your Flowers</h2>
                    <p>Select the flowers you want in your bouquet.</p>

                    {loading ? (
                        <p>Loading flowers...</p>
                    ) : (
                        flowers.map(flower => (
                            <div className="flower-option" key={flower.id}>
                                <div>
                                    <span className="option-icon">
                                        {flower.type === "lily" ? "🤍" : "🌹"}
                                    </span>

                                    <div>
                                        <h3>{flower.name}</h3>
                                        <p>KSh {flower.price} each</p>
                                    </div>
                                </div>

                                <div className="quantity-control">
                                    <button onClick={() => updateQuantity(flower.id, -1)}>
                                        −
                                    </button>

                                    <strong>{quantities[flower.id] || 0}</strong>

                                    <button onClick={() => updateQuantity(flower.id, 1)}>
                                        +
                                    </button>
                                </div>
                            </div>
                        ))
                    )}

                    <div className="personal-message">
                        <h3>Personalise Your Bouquet</h3>

                        <input
                            type="text"
                            placeholder="Your name"
                            value={customer}
                            onChange={event => setCustomer(event.target.value)}
                        />

                        <textarea
                            placeholder="Write a special message..."
                            value={message}
                            onChange={event => setMessage(event.target.value)}
                        />
                    </div>
                </div>

                <div className="bouquet-preview">
                    <h2>Your Bouquet</h2>
                    <p>Watch your flowers come together.</p>

                    <Bouquet flowers={selectedFlowers} />

                    <div className="bouquet-summary">
                        <div>
                            <span>Total flowers</span>
                            <strong>{totalItems}</strong>
                        </div>

                        <div>
                            <span>Total price</span>
                            <strong>KSh {totalPrice.toLocaleString()}</strong>
                        </div>
                    </div>

                    <button
                        className="create-bouquet-button"
                        onClick={createBouquet}
                        disabled={submitting || loading}
                    >
                        {submitting ? "Creating..." : "Create My Bouquet 💐"}
                    </button>

                    {notice && <p className="bouquet-notice">{notice}</p>}
                </div>

            </section>
        </main>
    );
}

export default BouquetStudio;