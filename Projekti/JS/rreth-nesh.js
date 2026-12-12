document.addEventListener("DOMContentLoaded", () => {
    const stats = document.querySelectorAll(".stat-box strong");

    stats.forEach((el) => {
        const originalText = el.textContent.trim();
        const match = originalText.match(/^([\d,]+)(.*)$/);
        if (!match) return;

        const target = parseInt(match[1].replace(/,/g, ""), 10);
        const suffix = match[2] || "";
        const useComma = match[1].includes(",");
        const duration = 800;
        const start = performance.now();

        const update = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const value = Math.round(progress * target);
            const formatted = useComma ? value.toLocaleString("en-US") : String(value);

            el.textContent = `${formatted}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = originalText;
            }
        };

        requestAnimationFrame(update);
    });
});