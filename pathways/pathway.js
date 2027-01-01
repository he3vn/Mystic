const similarSection = document.querySelector(".similar");
const similarTrack = document.querySelector(".similar-track");
const prevButton = document.querySelector('[data-slide="previous"]');
const nextButton = document.querySelector('[data-slide="next"]');

function updateSliderButtons() {
    if (!similarTrack || !prevButton || !nextButton) {
        return;
    }
    const maxScroll = similarTrack.scrollWidth - similarTrack.clientWidth;
    prevButton.disabled = similarTrack.scrollLeft <= 2;
    nextButton.disabled = similarTrack.scrollLeft >= maxScroll - 2;
}

function slideTrack(direction) {
    if (!similarTrack) {
        return;
    }
    const step = similarTrack.clientWidth * 0.78;
    similarTrack.scrollBy({
        left: direction * step,
        behavior: "smooth"
    });
}

if (similarTrack && prevButton && nextButton) {
    prevButton.addEventListener("click", () => slideTrack(-1));
    nextButton.addEventListener("click", () => slideTrack(1));
    similarTrack.addEventListener("scroll", updateSliderButtons, { passive: true });
    window.addEventListener("resize", updateSliderButtons);
    updateSliderButtons();

    let isDragging = false;
    let dragStart = 0;
    let scrollStart = 0;
    let didDrag = false;

    similarTrack.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) {
            return;
        }
        if (event.target.closest("a, button")) {
            return;
        }
        isDragging = true;
        dragStart = event.clientX;
        scrollStart = similarTrack.scrollLeft;
        didDrag = false;
    });

    similarTrack.addEventListener("pointermove", (event) => {
        if (!isDragging) {
            return;
        }
        const distance = event.clientX - dragStart;
        if (Math.abs(distance) > 5) {
            if (!didDrag) {
                didDrag = true;
                similarTrack.classList.add("is-dragging");
                similarTrack.setPointerCapture(event.pointerId);
            }
            similarTrack.scrollLeft = scrollStart - distance;
        }
    });

    function stopDragging(event) {
        if (!isDragging) {
            return;
        }
        isDragging = false;
        if (similarTrack.hasPointerCapture(event.pointerId)) {
            similarTrack.releasePointerCapture(event.pointerId);
        }
        similarTrack.classList.remove("is-dragging");
    }

    similarTrack.addEventListener("pointerup", stopDragging);
    similarTrack.addEventListener("pointercancel", stopDragging);

    similarTrack.addEventListener("click", (event) => {
        if (didDrag) {
            event.preventDefault();
            event.stopPropagation();
            didDrag = false;
        }
    }, true);
}

if (similarSection) {
    const heading = similarSection.querySelector("h2");
    if (heading) {
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                similarSection.classList.add("is-in");
                observer.disconnect();
            }
        }, { threshold: 0.15 });
        observer.observe(heading);
    }
}
