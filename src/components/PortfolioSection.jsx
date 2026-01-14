import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    { title: "Project One", category: "Web App", image: "https://colorlib.com/wp/wp-content/uploads/sites/2/videograph-free-template-353x278.jpg" },
    { title: "Project Two", category: "Mobile App", image: "https://colorlib.com/wp/wp-content/uploads/sites/2/videograph-free-template-353x278.jpg" },
    { title: "Project Three", category: "Dashboard", image: "https://colorlib.com/wp/wp-content/uploads/sites/2/videograph-free-template-353x278.jpg" },
    { title: "Project Four", category: "E-Commerce", image: "https://colorlib.com/wp/wp-content/uploads/sites/2/videograph-free-template-353x278.jpg" },
    { title: "Project Five", category: "AI & Cloud", image: "https://colorlib.com/wp/wp-content/uploads/sites/2/videograph-free-template-353x278.jpg" },
    { title: "Project Six", category: "Design", image: "https://colorlib.com/wp/wp-content/uploads/sites/2/videograph-free-template-353x278.jpg" },
];

const PortfolioSection = () => {
    const cardsRef = useRef([]);
    cardsRef.current = [];

    const addCard = (el) => {
        if (el && !cardsRef.current.includes(el)) cardsRef.current.push(el);
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardsRef.current.forEach((card, i) => {
                const front = card.querySelector(".portfolio-card__front");
                const back = card.querySelector(".portfolio-card__back");
                const btn = card.querySelector(".portfolio-card__btn");
                const particles = card.querySelectorAll(".particle");

                /* ===========================
                   1) CINEMATIC SCROLL ANIMATION
                ============================*/
                gsap.fromTo(
                    card,
                    { opacity: 0, y: 80 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: { trigger: card, start: "top 85%" },
                        delay: i * 0.15,
                    }
                );

                /* ===========================
                   2) FLOATING GOLD PARTICLES
                ============================*/
                particles.forEach((p) => {
                    gsap.to(p, {
                        x: gsap.utils.random(-30, 30),
                        y: gsap.utils.random(-30, 30),
                        opacity: gsap.utils.random(0.2, 0.8),
                        duration: gsap.utils.random(3, 6),
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });
                });

                /* ===========================
                3) 3D CARD FLIP ON CLICK
                ============================*/
                let flipped = false;

                card.addEventListener("click", () => {
                    flipped = !flipped;

                    gsap.to(front, {
                        rotateY: flipped ? -180 : 0,
                        duration: 0.8,
                        ease: "power3.inOut",
                    });

                    gsap.to(back, {
                        rotateY: flipped ? 0 : 180,
                        duration: 0.8,
                        ease: "power3.inOut",
                    });
                });

                /* ===========================
                4) MAGNETIC BUTTON EFFECT
                ============================*/
                if (btn) {
                    const strength = 30;

                    card.addEventListener("mousemove", (e) => {
                        const rect = btn.getBoundingClientRect();
                        const x = e.clientX - rect.left - rect.width / 2;
                        const y = e.clientY - rect.top - rect.height / 2;

                        gsap.to(btn, {
                            x: x / strength,
                            y: y / strength,
                            duration: 0.3,
                        });
                    });

                    card.addEventListener("mouseleave", () => {
                        gsap.to(btn, { x: 0, y: 0, duration: 0.4 });
                    });
                }
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="portfolio-section">
            <h2 className="portfolio-section__title">Our Portfolio</h2>
            <p className="portfolio-section__subtitle">
                Projects built with innovation, precision and elite craftsmanship.
            </p>

            <div className="portfolio-section__grid">
                {projects.map((proj, i) => (
                    <div className="portfolio-card" key={i} ref={addCard}>

                        {/* Golden Floating Particles */}
                        {[...Array(7)].map((_, i) => (
                            <span key={i} className="particle"></span>
                        ))}

                        <div className="portfolio-card__inner">

                            {/* FRONT SIDE */}
                            <div className="portfolio-card__front">
                                <div className="portfolio-card__image">
                                    <img src={proj.image} alt={proj.title} />
                                </div>
                                <h3>{proj.title}</h3>
                                <p>{proj.category}</p>
                                <button className="portfolio-card__btn">View Project</button>
                            </div>

                            {/* BACK SIDE */}
                            <div className="portfolio-card__back">
                                <h3>{proj.title}</h3>
                                <p>High-quality solution built with modern technologies.</p>
                                <button className="portfolio-card__btn">Visit</button>
                            </div>

                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PortfolioSection;
