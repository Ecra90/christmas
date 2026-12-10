function ChristmasLily() {
    return (
        <div className="flower lily">
            <div className="lily-stem">
                <div className="lily-leaf left"></div>
                <div className="lily-leaf right"></div>
            </div>

            <div className="lily-bloom">
                {Array.from({ length: 6 }, (_, i) => (
                    <div
                        key={i}
                        className="lily-petal"
                        style={{ transform: `rotate(${i * 60}deg)` }}
                    />
                ))}

                <div className="lily-center">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    );
}

export default ChristmasLily;