/* =========================
   PAGE LOADER
========================= */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 500);

});


/* =========================
   TYPING EFFECT
========================= */

const typingText = document.getElementById("typingText");

const roles = [
    "Information Technology Student",
    "AI Enthusiast",
    "Database Learner",
    "Cloud Technology Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;


function typeEffect() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1800);

            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {
                roleIndex = 0;
            }

        }

    }

    setTimeout(
        typeEffect,
        deleting ? 45 : 80
    );
}

typeEffect();


/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("open");

    });

}


/* Close mobile menu */

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

    });

});


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================
   BACK TO TOP
========================= */

const backTop =
    document.getElementById("backTop");


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

});


backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   CONTACT FORM
========================= */

const contactForm =
    document.getElementById("contactForm");

const formStatus =
    document.getElementById("formStatus");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        formStatus.textContent =
            "Thank you! Your message is ready to connect.";

        contactForm.reset();

    });

}


/* =========================
   PROJECT PLACEHOLDER LINKS
========================= */

document.querySelectorAll(".project-link").forEach(link => {

    link.addEventListener("click", function (event) {

        if (this.getAttribute("href") === "#") {
            event.preventDefault();

            alert(
                "Project link will be added soon."
            );
        }

    });

});


/* =========================
   RESUME BUTTON
========================= */

const resumeBtn =
    document.getElementById("resumeBtn");

if (resumeBtn) {

    resumeBtn.addEventListener("click", function (event) {

        if (this.getAttribute("href") === "#") {

            event.preventDefault();

            alert(
                "Add your resume PDF inside the assets folder and update the Resume link."
            );

        }

    });

}


/* =========================
   THREE.JS 3D BACKGROUND
========================= */

const canvas =
    document.getElementById("heroCanvas");


if (canvas && typeof THREE !== "undefined") {

    const scene = new THREE.Scene();


    const camera =
        new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );


    camera.position.z = 5;


    const renderer =
        new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true,
            antialias: true
        });


    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );


    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );


    /* =========================
       PARTICLES
    ========================= */

    const particleCount = 900;

    const positions =
        new Float32Array(particleCount * 3);


    for (let i = 0; i < particleCount * 3; i += 3) {

        positions[i] =
            (Math.random() - 0.5) * 14;

        positions[i + 1] =
            (Math.random() - 0.5) * 8;

        positions[i + 2] =
            (Math.random() - 0.5) * 8;

    }


    const particleGeometry =
        new THREE.BufferGeometry();


    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
            positions,
            3
        )
    );


    const particleMaterial =
        new THREE.PointsMaterial({

            color: 0x38eee0,

            size: 0.025,

            transparent: true,

            opacity: 0.65

        });


    const particles =
        new THREE.Points(
            particleGeometry,
            particleMaterial
        );


    scene.add(particles);


    /* =========================
       WIREFRAME SPHERE
    ========================= */

    const sphereGeometry =
        new THREE.IcosahedronGeometry(
            1.6,
            2
        );


    const sphereMaterial =
        new THREE.MeshBasicMaterial({

            color: 0x38eee0,

            wireframe: true,

            transparent: true,

            opacity: 0.08

        });


    const sphere =
        new THREE.Mesh(
            sphereGeometry,
            sphereMaterial
        );


    sphere.position.set(
        1.2,
        0.1,
        -1
    );


    scene.add(sphere);


    /* =========================
       MOUSE
    ========================= */

    let mouseX = 0;
    let mouseY = 0;


    window.addEventListener(
        "mousemove",
        event => {

            mouseX =
                (event.clientX / window.innerWidth - 0.5);

            mouseY =
                (event.clientY / window.innerHeight - 0.5);

        }
    );


    /* =========================
       ANIMATION
    ========================= */

    const clock =
        new THREE.Clock();


    function animate() {

        requestAnimationFrame(animate);

        const time =
            clock.getElapsedTime();


        particles.rotation.y =
            time * 0.025;

        particles.rotation.x =
            time * 0.01;


        sphere.rotation.x =
            time * 0.08;

        sphere.rotation.y =
            time * 0.12;


        sphere.position.x =
            1.2 + mouseX * 0.3;

        sphere.position.y =
            0.1 - mouseY * 0.3;


        camera.position.x +=
            (mouseX * 0.15 - camera.position.x) * 0.02;

        camera.position.y +=
            (-mouseY * 0.15 - camera.position.y) * 0.02;


        renderer.render(
            scene,
            camera
        );

    }


    animate();


    /* =========================
       RESIZE
    ========================= */

    window.addEventListener(
        "resize",
        () => {

            camera.aspect =
                window.innerWidth /
                window.innerHeight;

            camera.updateProjectionMatrix();


            renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );

        }
    );

}
