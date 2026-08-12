import "./About.css";

export default function AboutPage(){
    return(
        <main className="about-page">
            <section className="about-hero">
                <span className="about-eyebrow">ABOUT THE PROJECT</span>
                <h1>Cocktail Explorer</h1>
                <p className="about-intro">
                    A simple and enjoyable way to explore cocktails by category,
                    discover drink details, and keep track of previous searches.
                </p>
            </section>

            <section className="about-grid" aria-label="Project information">
                <article className="about-card">
                    <span className="about-number">01</span>
                    <h2>What it does</h2>
                    <p>
                        Choose a category, browse the first ten matching drinks,
                        and open any cocktail to view its glass type and preparation
                        instructions.
                    </p>
                </article>

                <article className="about-card">
                    <span className="about-number">02</span>
                    <h2>Built with</h2>
                    <ul className="tech-list">
                        <li>React</li>
                        <li>TypeScript</li>
                        <li>Vite</li>
                        <li>React Router</li>
                        <li>TheCocktailDB API</li>
                        <li>Local Storage</li>
                    </ul>
                </article>

                <article className="about-card about-card-wide">
                    <span className="about-number">03</span>
                    <h2>About the developer</h2>
                    <p>
                        Hi, I&apos;m Ohad — a Full Stack development student building
                        practical projects and improving my skills in modern web
                        development, one feature at a time.
                    </p>
                </article>
            </section>

            <footer className="about-footer">
                <p>Built with curiosity, code, and a splash of creativity.</p>
            </footer>
        </main>
    )
}
