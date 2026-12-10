import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Snowfall from "./components/Snowfall";
import Home from "./pages/Home";
import FlowerGarden from "./pages/FlowerGarden";
import BouquetStudio from "./pages/BouquetStudio";
import MusicPlayer from "./components/MusicPlayer";
import ChristmasWishes from "./pages/ChristmasWishes";
import ChristmasTreePage from "./pages/ChristmasTreePage";

function App() {
    return (
        <>
            <Snowfall />
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/garden" element={<FlowerGarden />} />
                <Route path="/bouquet" element={<BouquetStudio />} />
                <Route path="/wishes" element={<ChristmasWishes />} />
                <Route path="/tree" element={<ChristmasTreePage />} />
            </Routes>
            <MusicPlayer />
        </>
    );
}

export default App;