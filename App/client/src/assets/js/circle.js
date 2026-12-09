import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export function circle(section) {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
        const record = section.querySelector(".main_record");
        const rings = [".c1", ".c2", ".c3", ".c4", ".c5", ".c6"];

        const rotation = gsap.timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
                trigger: record,
                start: "top bottom",
                end: "bottom bottom",
                scrub: true,
            },
        });

        rings.forEach((ring, index) => {
            const direction = index % 2 === 0 ? 1 : -1;
            rotation.to(record.querySelectorAll(ring + " img"), {
                rotation: direction * 360 * (1.5 + index * 0.2),
            }, 0);
        });
        rotation.to(record.querySelector(".blue_circle"), { opacity: 1 }, 0);
        rotation.to(record.querySelector(".circle"), { opacity: 0 }, 0);

        gsap.to(document.body, {
            "--bg-color": "#08212F",
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: 0,
                end: "top center",
                scrub: true,
            },
        });
    });

    return () => media.revert();
}
