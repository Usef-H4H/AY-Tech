import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LetsTalk = () => {
    const sectionRef = useRef(null);
    const formRef = useRef(null);
    const badgeRef = useRef(null);
    const btnRef = useRef(null);
    const inputsRef = useRef([]);
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    inputsRef.current = [];

    const addInputRef = (el) => {
        if (el && !inputsRef.current.includes(el)) inputsRef.current.push(el);
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Entrance animations
            gsap.fromTo(
                sectionRef.current,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
                }
            );

            // Form elements stagger
            gsap.from(inputsRef.current, {
                opacity: 0,
                y: 20,
                stagger: 0.12,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: { trigger: formRef.current, start: "top 85%" },
            });

            // Badge pop
            gsap.fromTo(
                badgeRef.current,
                { scale: 0.85, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.4)", delay: 0.6 }
            );

            // Button shine loop (subtle)
            gsap.to(btnRef.current, {
                keyframes: [
                    { boxShadow: "0 0 6px rgba(245,183,58,0.12)", duration: 1.5 },
                    { boxShadow: "0 0 18px rgba(245,183,58,0.18)", duration: 1.5 },
                ],
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 1,
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Magnetic button — follows small on-mouse within .btn-area
    useEffect(() => {
        const btn = btnRef.current;
        if (!btn) return;

        const onMove = (e) => {
            const rect = btn.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) / 16;
            const y = (e.clientY - rect.top - rect.height / 2) / 22;
            gsap.to(btn, { x, y, duration: 0.25, ease: "power2.out" });
        };
        const onLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.4, ease: "power3.out" });

        const area = formRef.current;
        area?.addEventListener("mousemove", onMove);
        area?.addEventListener("mouseleave", onLeave);

        return () => {
            area?.removeEventListener("mousemove", onMove);
            area?.removeEventListener("mouseleave", onLeave);
        };
    }, []);

    const validate = ({ name, contact, message }) => {
        return name.trim().length >= 2 && contact.trim().length >= 4 && message.trim().length >= 10;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (sending || sent) return;

        const form = new FormData(e.target);
        const payload = {
            name: form.get("name") || "",
            contact: form.get("contact") || "",
            message: form.get("message") || "",
        };

        if (!validate(payload)) {
            // small shake
            gsap.fromTo(formRef.current, { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.6)" });
            return;
        }

        setSending(true);
        // Simulate send
        gsap.to(btnRef.current, { scale: 0.96, duration: 0.12, ease: "power2.out" });
        setTimeout(() => {
            setSending(false);
            setSent(true);
            // success animation
            gsap.fromTo(
                btnRef.current,
                { scale: 1.06, boxShadow: "0 0 0 rgba(0,0,0,0)" },
                { scale: 1, boxShadow: "0 0 22px rgba(245,183,58,0.35)", duration: 0.5, ease: "back.out(1.2)" }
            );
        }, 1100);
    };

    return (
        <section ref={sectionRef} id="contact" className="lets-talk-section">
            <div className="lets-talk__inner">
                {/* Left decorative area (logo / message) */}
                <div className="lets-talk__left">
                    <div className="badge" ref={badgeRef}>
                        <div className="badge__ribbon">Exclusive</div>
                        <div className="badge__body">Be our Client of the Year</div>
                    </div>

                    <h2 className="lets-talk__title">Let’s Talk</h2>
                    <p className="lets-talk__subtitle">
                        Have an idea? Let’s build something exceptional together. Tell us the vision, timeline, and goals —
                        we’ll make it VIP.
                    </p>

                    <ul className="lets-talk__bullets">
                        <li>Priority onboarding</li>
                        <li>Dedicated PM</li>
                        <li>Custom roadmap & SLA</li>
                    </ul>
                </div>

                {/* Right form area */}
                <form
                    ref={formRef}
                    className={`lets-talk__form ${sent ? "sent" : ""}`}
                    onSubmit={handleSubmit}
                    aria-label="Contact form"
                >
                    <div className="input-row">
                        <label className="input-wrap">
                            <input name="name" ref={addInputRef} placeholder=" " />
                            <span className="label">Full name</span>
                        </label>

                        <label className="input-wrap">
                            <input name="contact" ref={addInputRef} placeholder=" " />
                            <span className="label">Email or Phone</span>
                        </label>
                    </div>

                    <label className="input-wrap textarea">
                        <textarea name="message" rows="5" ref={addInputRef} placeholder=" " />
                        <span className="label">Tell us about your project</span>
                    </label>

                    <div className="form-actions">
                        <div className="btn-area">
                            <button
                                ref={btnRef}
                                className="btn-primary"
                                type="submit"
                                aria-disabled={sending || sent}
                                disabled={sending || sent}
                            >
                                {sending ? "Sending..." : sent ? "Thanks! We'll be in touch" : "Send Message"}
                                <span className="btn-shine" aria-hidden></span>
                            </button>
                        </div>

                        <div className="contact-meta">
                            <small>Or email us at <strong>hello@ay-tek.com</strong></small>
                        </div>
                    </div>
                </form>
            </div>

            {/* Floating particle layer */}
            {/* <div className="lets-talk__particles" aria-hidden>
                {[...Array(16)].map((_, i) => (
                    <span key={i} className="lt-particle" />
                ))}
            </div> */}
        </section>
    );
};

export default LetsTalk;
