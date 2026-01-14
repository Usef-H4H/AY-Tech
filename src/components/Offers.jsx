import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const packs = [
    {
        id: "basic",
        title: "BASIC",
        subtitle: "Starter presence",
        price: "1 000 MAD",
        specs: ["Up to 2 pages", "Responsive layout", "1 revision", "Basic SEO"],
        pages: "2 pages",
        delivery: "3 days",
        support: "3 days",
        icon: "basic",
        badge: null,
    },
    {
        id: "standard",
        title: "STANDARD",
        subtitle: "Recommended",
        price: "3 000 MAD",
        specs: ["Up to 5 pages", "CMS integration", "2 revisions", "SEO starter"],
        pages: "5 pages",
        delivery: "5 days",
        support: "7 days",
        icon: "standard",
        badge: "Most popular",
    },
    {
        id: "premium",
        title: "PREMIUM",
        subtitle: "Advanced",
        price: "7 000 MAD",
        specs: ["Up to 10 pages", "E-commerce / features", "4 revisions", "Analytics"],
        pages: "10 pages",
        delivery: "7 days",
        support: "14 days",
        icon: "premium",
        badge: null,
    },
    {
        id: "epic",
        title: "EPIC",
        subtitle: "Enterprise / Custom",
        price: "Contact",
        specs: ["Web + Mobile", "Dedicated PM", "Priority SLA", "Full Product Build"],
        pages: "Custom",
        delivery: "14+ days",
        support: "SLA",
        icon: "epic",
        badge: "Epic",
    },
];

const Icon = ({ name }) => {
    switch (name) {
        case "basic":
            return (
                <svg viewBox="0 0 24 24" aria-hidden className="icon-svg">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <rect x="6" y="6" width="4" height="4" />
                    <rect x="14" y="6" width="4" height="4" />
                    <rect x="6" y="14" width="4" height="4" />
                    <rect x="14" y="14" width="4" height="4" />
                </svg>
            );
        case "standard":
            return (
                <svg viewBox="0 0 24 24" aria-hidden className="icon-svg">
                    <path d="M3 5h18v10H3z" />
                    <path d="M7 17h10v2H7z" />
                </svg>
            );
        case "premium":
            return (
                <svg viewBox="0 0 24 24" aria-hidden className="icon-svg">
                    <path d="M12 2l2.6 6.8L22 9.2l-5 3.8L18 22l-6-3.6L6 22l1-8.9L2 9.2l7.4-.4z" />
                </svg>
            );
        case "epic":
            return (
                <svg viewBox="0 0 24 24" aria-hidden className="icon-svg">
                    <path d="M12 2l2.2 4.6L19 7l-3.5 3.1L16 15l-4-2.6L8 15l.5-4.9L5 7l4.8-.4L12 2z" />
                    <circle cx="12" cy="17.5" r="1.5" />
                </svg>
            );
        default:
            return null;
    }
};

const Offers = () => {
    const rootRef = useRef(null);
    const cardRefs = useRef([]);
    cardRefs.current = [];

    const addToRefs = (el) => {
        if (el && !cardRefs.current.includes(el)) cardRefs.current.push(el);
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Entrance animation: staggered
            gsap.fromTo(
                cardRefs.current,
                { opacity: 0, y: 40, scale: 0.98 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1,
                    ease: "power3.out",
                    stagger: 0.15,
                    scrollTrigger: { trigger: rootRef.current, start: "top 85%" },
                }
            );

            // Price emphasis
            cardRefs.current.forEach((card) => {
                const priceEl = card.querySelector(".pack-price");
                if (priceEl) {
                    gsap.fromTo(
                        priceEl,
                        { scale: 0.95, opacity: 0.9 },
                        { scale: 1, opacity: 1, duration: 0.6, ease: "elastic.out(1,0.6)", delay: 0.6 }
                    );
                }
            });

            // Card tilt + icon parallax
            cardRefs.current.forEach((card) => {
                const iconWrap = card.querySelector(".pack-icon");
                const inner = card.querySelector(".pack-card-inner");

                const handleMove = (e) => {
                    const r = card.getBoundingClientRect();
                    const rx = ((e.clientX - r.left) / r.width - 0.5) * 10;
                    const ry = ((e.clientY - r.top) / r.height - 0.5) * 6;
                    gsap.to(inner, { rotationY: rx, rotationX: -ry, scale: 1.02, duration: 0.45, ease: "power2.out", transformPerspective: 800 });

                    if (iconWrap) {
                        const ix = ((e.clientX - r.left) / r.width - 0.5) * 12;
                        const iy = ((e.clientY - r.top) / r.height - 0.5) * 12;
                        gsap.to(iconWrap, { x: ix, y: iy, duration: 0.35, ease: "power2.out" });
                    }
                };

                const handleLeave = () => {
                    gsap.to(inner, { rotationY: 0, rotationX: 0, scale: 1, duration: 0.6, ease: "power3.out" });
                    if (iconWrap) gsap.to(iconWrap, { x: 0, y: 0, duration: 0.6, ease: "power3.out" });
                };

                card.addEventListener("mousemove", handleMove);
                card.addEventListener("mouseleave", handleLeave);
            });
        }, rootRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="packs-section" ref={rootRef} aria-labelledby="packs-title">
            <div className="packs-inner">
                <header className="packs-head">
                    <h2 id="packs-title" className="packs-title">Our Packs</h2>
                    <p className="packs-sub">
                        Choose a VIP package that matches your ambition — clear deliverables, fast delivery.
                    </p>
                </header>

                <div className="packs-grid">
                    {packs.map((p) => (
                        <article
                            key={p.id}
                            ref={addToRefs}
                            className={`pack-card pack-${p.id}`}
                            tabIndex={0}
                            aria-label={`${p.title} pack — ${p.price}`}
                        >
                            <div className="pack-card-inner">
                                {p.badge && (
                                    <div className={`pack-badge ${p.badge === "Epic" ? "badge-epic" : "badge-popular"}`}>
                                        {p.badge}
                                    </div>
                                )}

                                <div className="pack-icon-wrap">
                                    <div className="pack-icon" aria-hidden>
                                        <Icon name={p.icon} />
                                    </div>
                                </div>

                                <div className="pack-body">
                                    <div className="pack-header">
                                        <h3 className="pack-title">{p.title}</h3>
                                        <div className="pack-subtitle">{p.subtitle}</div>
                                    </div>

                                    <ul className="pack-features" aria-hidden>
                                        {p.specs.map((s, i) => (
                                            <li key={i}><span className="dot" />{s}</li>
                                        ))}
                                    </ul>

                                    <div className="pack-meta">
                                        <span className="meta-chip">{p.pages}</span>
                                        <span className="meta-chip">{p.delivery}</span>
                                        <span className="meta-chip">{p.support}</span>
                                    </div>

                                    <div className="pack-price-wrap">
                                        <div className="pack-price">{p.price}</div>
                                        <button
                                            className="pack-cta"
                                            aria-label={`Get ${p.title} — ${p.price}`}
                                            onClick={() => {
                                                const el = document.getElementById("contact");
                                                if (el) el.scrollIntoView({ behavior: "smooth" });
                                            }}
                                        >
                                            Get this offer
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {p.id === "epic" && (
                                <div className="pack-particles" aria-hidden>
                                    {[...Array(8)].map((_, i) => <span className="pp" key={i} />)}
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Offers;
