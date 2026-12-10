import { useEffect, useState } from "react";

function Snowfall() {
const [flakes, setFlakes] = useState([]);

useEffect(() => {
    setFlakes(
        Array.from({ length: 70 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            duration: 5 + Math.random() * 10,
            delay: Math.random() * 10,
            size: 3 + Math.random() * 5
        }))
    );
}, []);

return (
    <div className="snowfall">
        {flakes.map((flake) => (
            <span
                key={flake.id}
                className="snowflake"
                style={{
                    left: `${flake.left}%`,
                    animationDuration: `${flake.duration}s`,
                    animationDelay: `${flake.delay}s`,
                    fontSize: `${flake.size}px`
                }}
            >
                ❄
            </span>
        ))}
    </div>
);

}

export default Snowfall;