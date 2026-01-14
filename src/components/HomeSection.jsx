import { useEffect, useState, useRef } from "react";

const HomeSection = () => {
  const sentences = [
    "We build next-generation digital experiences.",
    "We transform your ideas into powerful solutions.",
    "We craft premium websites for elite businesses.",
  ];

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // PARALLAX REFS
  const logoRef = useRef(null);
  const imgRef = useRef(null);

  /* ---------------- Typing Effect ---------------- */
  useEffect(() => {
    const currentSentence = sentences[index];
    let speed = isDeleting ? 60 : 90;

    const typing = setTimeout(() => {
      setText(prev =>
        isDeleting
          ? currentSentence.substring(0, prev.length - 1)
          : currentSentence.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === currentSentence) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setIndex(prev => (prev + 1) % sentences.length);
      }
    }, speed);

    return () => clearTimeout(typing);
  }, [text, isDeleting, index]);


  /* ---------------- Parallax Effect ---------------- */
  useEffect(() => {
    const container = logoRef.current;
    const img = imgRef.current;

    if (!container || !img) return;

    const handleMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;   // cursor pos inside circle
      const y = e.clientY - rect.top;

      const offsetX = (x - rect.width / 2) / 40;   // reduce movement
      const offsetY = (y - rect.height / 2) / 40;

      img.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(1.05)`;
    };

    const reset = () => {
      img.style.transform = `translate(0,0) scale(1)`;
    };

    container.addEventListener("mousemove", handleMove);
    container.addEventListener("mouseleave", reset);

    return () => {
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <section id="home" className="home" ref={logoRef}>
      <div className="home__content">

        {/* LOGO PLACEHOLDER */}
        <div className="home__logo">
          <div className="logo-placeholder">
            <img ref={imgRef} src="/logo1.png" alt="logo" />
          </div>
        </div>

        {/* MAIN TITLE */}
        <h1 className="home__title">
          Welcome to <span>AY-TEK</span> Digital Solutions
        </h1>

        {/* TYPING SUBTITLE */}
        <h2 className="home__subtitle">
          {text}
          <span className="cursor">|</span>
        </h2>

        {/* DESCRIPTION */}
        <p className="home__desc">
          We deliver premium digital products, websites, branding and integrated
          solutions built with modern technologies. Our mission is to help you
          stand out and grow with world-class design & development.
        </p>

      </div>
    </section>
  );
};

export default HomeSection;
