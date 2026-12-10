import ChristmasLily from "./ChristmasLily";
import ChristmasRose from "./ChristmasRose";

function Bouquet({ flowers }) {
    const selectedFlowers = flowers.flatMap((flower) =>
        Array.from({ length: Math.min(flower.quantity, 12) }, (_, index) => ({
            ...flower,
            key: `${flower.id}-${index}`
        }))
    );

    return (
        <div className="bouquet-display">
            {selectedFlowers.length === 0 ? (
                <div className="empty-bouquet">
                    <span>💐</span>
                    <p>Your bouquet will appear here.</p>
                </div>
            ) : (
                <div className="bouquet-arrangement">
                    <div className="bouquet-flowers">
                        {selectedFlowers.map((flower, index) => (
                            <div
                                key={flower.key}
                                className="bouquet-flower"
                                style={{
                                    transform: `translateY(${Math.abs(index - (selectedFlowers.length - 1) / 2) * 8}px) rotate(${(index - (selectedFlowers.length - 1) / 2) * 9}deg)`,
                                    zIndex: index
                                }}
                            >
                                {flower.type === "lily" ? (
                                    <ChristmasLily />
                                ) : (
                                    <ChristmasRose />
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="bouquet-wrapping">
                        <div className="bouquet-ribbon">🎀</div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Bouquet;