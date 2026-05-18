const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 100;

        if (current < target) {
            counter.innerText = `${Math.ceil(current + increment)}`;
            setTimeout(updateCounter, 30);
        } else {
            counter.innerText = target + "+";
        }
    };

    updateCounter();
});
tsParticles.load("particles-js", {
    background: {
        color: {
            value: "transparent"
        }
    },

    particles: {
        number: {
            value: 60
        },

        color: {
            value: "#38bdf8"
        },

        links: {
            enable: true,
            color: "#38bdf8",
            distance: 150
        },

        move: {
            enable: true,
            speed: 2
        },

        size: {
            value: 3
        },

        opacity: {
            value: 0.5
        }
    },

    interactivity: {
        events: {
            onHover: {
                enable: true,
                mode: "repulse"
            }
        }
    }
});
window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        loader.classList.add("hide");
    }

});
const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});

/* Hover Effect */
const hoverElements = document.querySelectorAll("a, button");

hoverElements.forEach(element => {

    element.addEventListener("mouseenter", () => {
        cursor.classList.add("hovered");
    });

    element.addEventListener("mouseleave", () => {
        cursor.classList.remove("hovered");
    });

});
const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / 20) * -1;
        const rotateY = (x - centerX) / 20;

        card.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "rotateX(0) rotateY(0)";

    });

});
const form = document.getElementById("contact-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const response = await fetch("https://portfolio-backend-xv8l.onrender.com/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      email,
      message
    })
  });

  const data = await response.json();

  alert(data.message);
});