function ChristmasRose() {
    return (
        <div className="flower rose">
            <div className="rose-stem">
                <div className="rose-leaf left"></div>
                <div className="rose-leaf right"></div>
            </div>

            <div className="rose-bloom">
                {Array.from({ length: 12 }, (_, i) => (
                    <div
                        key={i}
                        className="rose-petal"
                        style={{
                            transform: `rotate(${i * 30}deg) translateY(-8px)`
                        }}
                    />
                ))}

                <div className="rose-core"></div>
            </div>
        </div>
    );
}

export default ChristmasRose;