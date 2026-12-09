import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

export function timeLine(section) {
    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add("(min-width: 651px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.selector(section);
        gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "+=2000",
                scrub: true,
                pin: true,
                anticipatePin: 1,
            },
        })
            .from(cards(".i2"), { y: -200, autoAlpha: 0, borderRadius: 200 })
            .from(cards(".i1"), { y: 200, autoAlpha: 0, borderRadius: 200 })
            .from(cards(".i3"), { y: -200, autoAlpha: 0, borderRadius: 200 });
    });

    return () => media.revert();
}
