import { useRef, useState } from "react";
import { Play, Pause, Volume2 } from "lucide-react";

function MusicPlayer() {
const audioRef = useRef(null);
const [playing, setPlaying] = useState(false);
const [volume, setVolume] = useState(0.35);

const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (playing) {
        audioRef.current.pause();
    } else {
        try {
            await audioRef.current.play();
        } catch (error) {
            console.error("Music playback failed:", error);
        }
    }
};

const changeVolume = (event) => {
    const newVolume = Number(event.target.value);
    setVolume(newVolume);

    if (audioRef.current) {
        audioRef.current.volume = newVolume;
    }
};

return (
    <div className="music-player">
        <audio
            ref={audioRef}
            src="/music/christmas-instrumental.mp3"
            loop
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
        />

        <button className="music-toggle" onClick={toggleMusic}>
            {playing ? <Pause size={20} /> : <Play size={20} />}
        </button>

        <div className="music-details">
            <strong>Christmas Classics</strong>
            <span>
                {playing
                    ? "♪ We Wish You a Merry Christmas"
                    : "Play Christmas music"}
            </span>
        </div>

        <Volume2 size={18} />

        <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={changeVolume}
            aria-label="Music volume"
        />
    </div>
);

}

export default MusicPlayer;