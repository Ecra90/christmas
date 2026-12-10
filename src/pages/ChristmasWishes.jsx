import { useRef, useState } from "react";
import { Copy, Share2, Download, Image, Send } from "lucide-react";
import { toPng, toBlob } from "html-to-image";

function ChristmasWishes() {
    const [name, setName] = useState("");
    const [wish, setWish] = useState("");
    const [createdWish, setCreatedWish] = useState("");
    const [copied, setCopied] = useState(false);
    const [cardLoading, setCardLoading] = useState(false);

    const cardRef = useRef(null);

    const createWish = () => {
        if (!name.trim() || !wish.trim()) {
            alert("Please enter your name and Christmas wish.");
            return;
        }

        setCreatedWish(
            `🎄 Merry Christmas from ${name}! 🎄\n\n${wish}\n\nMay your Christmas be filled with love, happiness and beautiful memories. ❤️`
        );

        setCopied(false);
    };

    const copyWish = async () => {
        try {
            await navigator.clipboard.writeText(createdWish);
            setCopied(true);
        } catch {
            alert("Unable to copy. Please select and copy manually.");
        }
    };

    const openShare = (url) => {
        window.open(url, "_blank", "noopener,noreferrer");
    };

    const shareWhatsApp = () => {
        openShare(`https://wa.me/?text=${encodeURIComponent(createdWish)}`);
    };

    const shareFacebook = () => {
        const url = encodeURIComponent(window.location.href);
        const quote = encodeURIComponent(createdWish);

        openShare(
            `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quote}`
        );
    };

    const shareX = () => {
        openShare(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(createdWish)}`
        );
    };

    const shareTelegram = () => {
        openShare(
            `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(createdWish)}`
        );
    };

    const shareEmail = () => {
        window.location.href =
            `mailto:?subject=${encodeURIComponent("My Christmas Wish 🎄")}&body=${encodeURIComponent(createdWish)}`;
    };

    const nativeShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "My Christmas Wish",
                    text: createdWish,
                    url: window.location.href
                });
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error(error);
                }
            }
        } else {
            copyWish();
        }
    };

    const shareInstagram = async () => {
        try {
            await navigator.clipboard.writeText(createdWish);
            window.open("https://www.instagram.com/", "_blank");
            alert("Your wish has been copied! Paste it into your Instagram post or story.");
        } catch (error) {
            console.error(error);
            alert("Could not copy your wish.");
        }
    };

    const downloadCard = async () => {
        const card = cardRef.current;
        if (!card) return;

        try {
            setCardLoading(true);

            const clonedCard = card.cloneNode(true);

            clonedCard.style.fontFamily = "Arial, sans-serif";
            clonedCard.style.fontWeight = "normal";

            const image = await toPng(clonedCard, {
                cacheBust: true,
                pixelRatio: 2,
                backgroundColor: "#06452d",
                skipAutoScale: true,
                fontEmbedCSS: ""
            });

            const link = document.createElement("a");
            link.download = "christmas-wish.png";
            link.href = image;
            link.click();

        } catch (error) {
            console.error("Download error:", error);
            alert("Card download failed. Check the browser console.");
        } finally {
            setCardLoading(false);
        }
    };

    const shareCardImage = async () => {
        if (!cardRef.current) return;

        try {
            setCardLoading(true);

            const blob = await toBlob(cardRef.current, {
                pixelRatio: 3,
                backgroundColor: "#06452d"
            });

            if (!blob) {
                throw new Error("Could not create card image.");
            }

            const file = new File(
                [blob],
                "christmas-wish.png",
                { type: "image/png" }
            );

            if (
                navigator.share &&
                navigator.canShare &&
                navigator.canShare({ files: [file] })
            ) {
                await navigator.share({
                    files: [file],
                    title: "My Christmas Wish",
                    text: "Sending you Christmas love! 🎄"
                });
            } else {
                await downloadCard();
                alert("Your card has been downloaded. You can now upload it to your favourite social platform!");
            }
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Image sharing failed:", error);
                alert("Unable to share the card. Try downloading it instead.");
            }
        } finally {
            setCardLoading(false);
        }
    };

    return (
        <main className="wishes-page">
            <section className="wishes-hero">
                <span className="eyebrow">SPREAD LOVE AND HAPPINESS</span>
                <h1>Christmas <span>Wishes</span></h1>

                <p>
                    The most beautiful gifts are the words we share
                    and the love we give.
                </p>

                <div className="wishes-decoration">🎄 ✨ 🎁</div>
            </section>

            <section className="wish-builder">
                <div className="wish-form">
                    <h2>Create Your Christmas Wish</h2>
                    <p>Write something beautiful to share with someone.</p>

                    <input
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />

                    <textarea
                        placeholder="Write your Christmas wish..."
                        value={wish}
                        onChange={e => setWish(e.target.value)}
                    />

                    <button onClick={createWish}>
                        Create My Wish ✨
                    </button>
                </div>

                <div className="wish-result">
                    {createdWish ? (
                        <>
                            <div className="wish-card" ref={cardRef}>
                                <span>✨</span>
                                <h2>A Christmas Wish</h2>

                                <p>{createdWish}</p>

                                <span>❤️ 🎄 ❤️</span>
                            </div>

                            <div className="card-image-actions">
                                <button
                                    onClick={downloadCard}
                                    disabled={cardLoading}
                                >
                                    <Download size={17} />
                                    Download Card
                                </button>

                                <button
                                    onClick={shareCardImage}
                                    disabled={cardLoading}
                                >
                                    <Image size={17} />
                                    Share Card Image
                                </button>
                            </div>

                            <div className="wish-actions">
                                <button onClick={copyWish}>
                                    <Copy size={17} />
                                    {copied ? "Copied!" : "Copy"}
                                </button>

                                <button onClick={nativeShare}>
                                    <Share2 size={17} />
                                    Share
                                </button>
                            </div>

                            <div className="social-sharing">
                                <h3>Share Your Christmas Wish</h3>
                                <p>Spread the Christmas magic everywhere!</p>

                                <div className="social-buttons">
                                    <button className="social-whatsapp" onClick={shareWhatsApp}>
                                        💬 WhatsApp
                                    </button>

                                    <button className="social-facebook" onClick={shareFacebook}>
                                        f Facebook
                                    </button>

                                    <button className="social-x" onClick={shareX}>
                                        𝕏 X
                                    </button>

                                    <button className="social-telegram" onClick={shareTelegram}>
                                        ✈ Telegram
                                    </button>

                                    <button className="social-email" onClick={shareEmail}>
                                        ✉ Email
                                    </button>

                                    <button className="social-instagram" onClick={shareInstagram}>
                                        📸 Share on Instagram
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="wish-placeholder">
                            <span>💌</span>
                            <h3>Your wish will appear here.</h3>
                            <p>Make someone's Christmas special.</p>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}

export default ChristmasWishes;