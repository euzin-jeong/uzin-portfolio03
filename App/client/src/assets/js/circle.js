import gsap from "gsap";

export function circle(section) {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
        const record = section.querySelector(".main_record");
        const firstProject = record.querySelector(".work_title:first-child");
        const finalProject = record.querySelector(".work_title:last-child");
        const styles = getComputedStyle(document.documentElement);
        const dark = styles.getPropertyValue("--subBg-color").trim();
        const mint = styles.getPropertyValue("--sub-color").trim();
        const darken = gsap.utils.interpolate(styles.getPropertyValue("--mainBg-color").trim(), dark);
        const lighten = gsap.utils.interpolate(dark, mint);
        let frame = 0;

        function update() {
            frame = 0;
            const viewport = window.innerHeight;
            const bounds = record.getBoundingClientRect();
            const sectionBounds = section.getBoundingClientRect();
            const firstProjectTop = firstProject.getBoundingClientRect().top;
            const rotationStart = viewport * 0.17;
            const rotationEnd = viewport * 0.45;
            const rotationDistance = Math.max(1, bounds.bottom - firstProjectTop + rotationStart - rotationEnd);
            const rotation = gsap.utils.clamp(0, 1, (rotationStart - firstProjectTop) / rotationDistance);
            const transition = gsap.utils.clamp(0, 1,
                (viewport * 0.62 - bounds.bottom) / (viewport * 0.44 + sectionBounds.bottom - bounds.bottom));
            const intro = gsap.utils.clamp(0, 1,
                window.scrollY / Math.max(1, sectionBounds.top + window.scrollY - viewport * 0.5));

            record.style.setProperty("--ring-angle", rotation * 360 + "deg");
            record.style.setProperty("--ring-progress", rotation);
            record.style.setProperty("--ring-brightness", 1 - transition * 0.65);
            document.body.style.setProperty("--bg-color", transition ? lighten(transition) : darken(intro));
            finalProject.style.color = transition >= 0.55 ? dark : transition >= 0.22 ? "#fff" : "";
        }

        function scheduleUpdate() {
            if (!frame) frame = requestAnimationFrame(update);
        }

        const observer = new ResizeObserver(scheduleUpdate);
        observer.observe(document.body);
        observer.observe(record);
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate);
        update();

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
            document.body.style.removeProperty("--bg-color");
            record.style.removeProperty("--ring-angle");
            record.style.removeProperty("--ring-progress");
            record.style.removeProperty("--ring-brightness");
            finalProject.style.removeProperty("color");
        };
    });

    return () => media.revert();
}
