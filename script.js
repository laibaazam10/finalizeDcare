document.addEventListener("DOMContentLoaded", function () {

    const isMobile = () => window.innerWidth < 992;

    /* ================= CLOSE DROPDOWNS ================= */
    function closeAll() {
        document.querySelectorAll(".dropdown-menu.show")
            .forEach(m => m.classList.remove("show"));

        const navbarCollapse = document.querySelector(".navbar-collapse");
        if (navbarCollapse) {
            navbarCollapse.classList.remove("show");
        }
    }

    /* ================= DESKTOP HOVER (SAFE ONCE ONLY) ================= */
    document.querySelectorAll(".navbar-nav > .dropdown").forEach(item => {

        item.addEventListener("mouseenter", function () {
            if (!isMobile()) {
                const menu = this.querySelector(".dropdown-menu");
                if (menu) menu.classList.add("show");
            }
        });

        item.addEventListener("mouseleave", function () {
            if (!isMobile()) {
                const menu = this.querySelector(".dropdown-menu");
                if (menu) menu.classList.remove("show");
            }
        });

    });

    /* ================= BACK BUTTON FIX ================= */
    window.addEventListener("pageshow", function () {
        closeAll();
    });

});
/* ================= HERO PARALLAX ================= */
const heroBg = document.querySelector('.hero-bg');

if (heroBg) {
    let currentPos = 0;
    const speed = 0.1;
    const parallaxFactor = 0.2;

    function parallax() {
        const scrollTop = window.pageYOffset;
        const targetPos = scrollTop * parallaxFactor;

        currentPos += (targetPos - currentPos) * speed;

        heroBg.style.transform = `translateY(${-currentPos}px)`;

        requestAnimationFrame(parallax);
    }

    requestAnimationFrame(parallax);
}


/* ================= COUNTER ================= */
document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll('.counter').forEach(counter => {

        const target = parseInt(counter.getAttribute('data-target'));
        let count = 0;

        const interval = setInterval(() => {

            count += Math.ceil(target / 100);

            if (count >= target) {
                counter.innerText = target + "+";
                clearInterval(interval);
            } else {
                counter.innerText = count;
            }

        }, 30);

    });

});


/* ================= CARD SCROLL ================= */
function focusCard(element) {
    element.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
    });
}


/* ================= VIDEO ================= */
function changeMainVideo(videoId, title) {
    let frame = document.getElementById("mainVideoFrame");

    if (frame) {
        frame.src = "https://www.youtube.com/embed/" + videoId + "?autoplay=1";
    }

    const titleBox = document.querySelector(".col-lg-8 h4");
    if (titleBox) {
        titleBox.innerText = title;
    }
}

function playMP4(src) {
    let frame = document.getElementById("mainVideoFrame");
    let video = document.getElementById("mainVideo");

    if (frame) {
        frame.src = "";
        frame.style.display = "none";
    }

    if (video) {
        video.style.display = "block";
        video.src = src;
        video.load();
        video.play();
    }
}


/* ================= INQUIRY MODAL ================= */
function openInquiry() {
    const modal = document.getElementById("inquiryModal");
    if (modal) modal.style.display = "block";
}

function closeInquiry() {
    const modal = document.getElementById("inquiryModal");
    if (modal) modal.style.display = "none";
}


/* ================= FORM ================= */
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("inquiryForm");

    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const popup = document.getElementById("successPopup");
        if (popup) popup.style.display = "flex";

        fetch(form.action, {
            method: "POST",
            body: new FormData(form)
        });

        form.reset();

        setTimeout(() => {
            if (popup) popup.style.display = "none";
            closeInquiry();
        }, 2500);

    });

});

document.querySelectorAll('.dropdown-submenu > a').forEach(item => {
    item.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        let submenu = this.nextElementSibling;
        if (submenu) {
            submenu.classList.toggle('show');
        }
    });
});