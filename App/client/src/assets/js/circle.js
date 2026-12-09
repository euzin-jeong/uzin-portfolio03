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
                end: "bottom 30%",
                scrub: true,
            },
        });

        rings.forEach((ring, index) => {
            const direction = index % 2 === 0 ? 1 : -1;
            rotation.to(record.querySelectorAll(ring + " img"), {
                rotation: direction * 360,
            }, 0);
        });
        rotation.to(record.querySelector(".blue_circle"), { opacity: 1 }, 0);
        rotation.to(record.querySelector(".circle"), { opacity: 0 }, 0);

        const styles = getComputedStyle(document.documentElement);
        const dark = styles.getPropertyValue("--subBg-color").trim();
        const mint = styles.getPropertyValue("--sub-color").trim();

        gsap.to(document.body, {
            "--bg-color": dark,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: 0,
                end: "top center",
                scrub: true,
            },
        });

        const background = gsap.timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
                trigger: record,
                start: "bottom 62%",
                endTrigger: section,
                end: "bottom 18%",
                scrub: true,
            },
        });

        background.fromTo(document.body, { "--bg-color": dark }, {
            "--bg-color": mint,
            immediateRender: false,
        }, 0);
        const finalProject = record.querySelector(".work_title:last-child");
        background.set(finalProject, { color: "#ffffff" }, 0.22);
        background.set(finalProject, { color: dark }, 0.55);
        background.fromTo(record.querySelector(".circle_wrap"), { filter: "brightness(1)" }, {
            filter: "brightness(0.35)",
            immediateRender: false,
        }, 0);
    });

    return () => media.revert();
}
