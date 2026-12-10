import { useState } from "react";

function ChristmasTree() {
    const [lightsOn, setLightsOn] = useState(true);
    const [starOn, setStarOn] = useState(true);
    const [ornaments, setOrnaments] = useState(true);
    const [colour, setColour] = useState("gold");

    const toggleLights = () => setLightsOn(!lightsOn);

    return (
        <div className="tree-experience">
            <div
                className={`interactive-tree ${lightsOn ? "lights-active" : ""}`}
                style={{
                    "--tree-light":
                        colour === "gold" ? "#ffd76a" :
                            colour === "red" ? "#ff4545" :
                                colour === "blue" ? "#55aaff" :
                                    "#ff79c6"
                }}
            >
                {starOn && (
                    <div className="tree-star glowing">★</div>
                )}

                <div className="tree-layer layer-one">
                    {ornaments && (
                        <>
                            <i>●</i>
                            <i>●</i>
                        </>
                    )}
                </div>

                <div className="tree-layer layer-two">
                    {ornaments && (
                        <>
                            <i>●</i>
                            <i>●</i>
                            <i>●</i>
                        </>
                    )}
                </div>

                <div className="tree-layer layer-three">
                    {ornaments && (
                        <>
                            <i>●</i>
                            <i>●</i>
                            <i>●</i>
                            <i>●</i>
                        </>
                    )}
                </div>

                <div className="tree-trunk"></div>
            </div>

            <div className="tree-controls">
                <h3>Decorate Your Christmas Tree</h3>

                <button onClick={toggleLights}>
                    {lightsOn ? "Turn Lights Off" : "Turn Lights On"}
                </button>

                <button onClick={() => setStarOn(!starOn)}>
                    {starOn ? "Turn Star Off" : "Turn Star On"}
                </button>

                <button onClick={() => setOrnaments(!ornaments)}>
                    {ornaments ? "Remove Ornaments" : "Add Ornaments"}
                </button>

                <div className="colour-options">
                    <span>Light colour:</span>

                    {["gold", "red", "blue", "pink"].map(option => (
                        <button
                            key={option}
                            className={`colour-button ${option} ${colour === option ? "active" : ""}`}
                            onClick={() => setColour(option)}
                        />
                    ))}
                </div>

                <p className={`tree-light-status ${lightsOn ? "lights-on" : ""}`}>
                    {lightsOn ? "✨ Your tree is glowing!" : "Your tree lights are off"}
                </p>
            </div>
        </div>
    );
}

export default ChristmasTree;