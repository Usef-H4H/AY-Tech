import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Web Development",
    desc: "Modern, high-performance websites with VIP design and UX.",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX48JYpPPow8zQXp34oKHyqRbECSs1dUpOdw&s",
  },
  {
    title: "Mobile Apps",
    desc: "iOS & Android applications with smooth performance.",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX48JYpPPow8zQXp34oKHyqRbECSs1dUpOdw&s",
  },
  {
    title: "UI/UX Design",
    desc: "Premium and modern designs that elevate user experience.",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX48JYpPPow8zQXp34oKHyqRbECSs1dUpOdw&s",
  },
  {
    title: "Cloud Solutions",
    desc: "Scalable, secure cloud architecture for your business.",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX48JYpPPow8zQXp34oKHyqRbECSs1dUpOdw&s",
  },
  {
    title: "E-Commerce Platforms",
    desc: "High-end online stores to maximize sales and visibility.",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX48JYpPPow8zQXp34oKHyqRbECSs1dUpOdw&s",
  },
  {
    title: "Consulting & Strategy",
    desc: "Tech strategy consulting to grow and innovate.",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX48JYpPPow8zQXp34oKHyqRbECSs1dUpOdw&s",
  },
];

const ServiceSection = () => {
  const cardRefs = useRef([]);
  cardRefs.current = [];

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) cardRefs.current.push(el);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, index) => {
        const icon = card.querySelector(".service-card__icon");

        // Entrance animation with glow pop
        gsap.fromTo(
          card,
          { opacity: 0, y: 50, boxShadow: "0 0 10px rgba(245,183,58,0.05)" },
          {
            opacity: 1,
            y: 0,
            boxShadow: "0 0 25px rgba(245,183,58,0.2)",
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
            delay: index * 0.15,
          }
        );

        // Mouse-based micro-parallax on icon
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10; // -5 to 5
          const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
          gsap.to(icon, { x: x, y: y, rotate: x, duration: 0.3 });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(icon, { x: 0, y: 0, rotate: 0, duration: 0.5 });
        });
      });
    });

    return () => ctx.revert(); // Proper cleanup
  }, []);

  return (
    <section className="service-section">
      <div className="sparkles">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="service-section__header">
        <h2 className="service-section__title">Our Premium Services</h2>
        <p className="service-section__subtitle">
          At AY-TEK Digital Solutions, we provide world-class solutions to elevate your business.
        </p>
      </div>

      <div className="service-section__grid">
        {services.map((service, index) => (
          <div className="service-card" key={index} ref={addToRefs}>
            <div className="service-card__icon">
              <img src={service.icon} alt={service.title} />
            </div>
            <h3 className="service-card__title">{service.title}</h3>
            <p className="service-card__desc">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceSection;
