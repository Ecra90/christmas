import ChristmasTree from "../components/ChristmasTree";

function ChristmasTreePage() {
    return (
        <main className="tree-page">
            <section className="tree-hero">
                <span className="eyebrow">LET THERE BE CHRISTMAS MAGIC</span>
                <h1>Our Christmas <span>Tree</span></h1>
                <p>Every little decoration makes Christmas more magical.</p>
            </section>

            <section className="tree-container">
                <ChristmasTree />
            </section>
        </main>
    );
}

export default ChristmasTreePage;