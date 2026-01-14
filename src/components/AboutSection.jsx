import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left text animation
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -60, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      // Right image animation
      gsap.fromTo(
        rightRef.current,
        { opacity: 0, x: 60, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about">
      {/* Floating VIP shapes */}
      <div className="floating-shapes">
        <span className="shape shape-1"></span>
        <span className="shape shape-2"></span>
        <span className="shape shape-3"></span>
      </div>

      <div className="about__container">
        {/* LEFT */}
        <div className="about__left" ref={leftRef}>
          <h2 className="about__title">Who We Are</h2>
          <p className="about__desc">
            AY-TEK Digital Solutions is a premium tech company specialized in
            building high-end digital products.
            <br /><br />
            We combine creativity, performance, and modern technologies to deliver
            world-class solutions for businesses who want to stand out.
          </p>
        </div>

        {/* RIGHT */}
        <div className="about__right" ref={rightRef}>
          <div className="about__image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1400"
              alt="Premium Digital Work"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
