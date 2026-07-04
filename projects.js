// ==============================
// Portfolio Projects
// ==============================

const projects = [
    {
        title: "Global E-Commerce Website",
        description: "A responsive e-commerce platform with shopping cart, user authentication, product search, and secure checkout.",
        image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800",
        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Node.js",
            "MongoDB"
        ],
        demo: "#",
        github: "#"
    },

    {
        title: "Restaurant Ordering System",
        description: "A modern restaurant website with online ordering, menu management, reservation system, and responsive design.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
        technologies: [
            "HTML",
            "CSS",
            "JavaScript",
            "Firebase"
        ],
        demo: "#",
        github: "#"
    },

    {
        title: "Student Information System",
        description: "A web application that manages students, grades, attendance, and academic records with a clean dashboard.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
        technologies: [
            "Vue",
            "Express",
            "MongoDB"
        ],
        demo: "#",
        github: "#"
    },

    {
        title: "Portfolio Website",
        description: "A personal portfolio featuring smooth animations, responsive layouts, and a modern user experience.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        technologies: [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        demo: "#",
        github: "#"
    }
];

// ==============================
// Generate Project Cards
// ==============================

const projectContainer = document.getElementById("projects-container");

projects.forEach(project => {

    const card = document.createElement("div");
    card.className = "project-card";

    card.innerHTML = `

        <img src="${project.image}" alt="${project.title}">

        <div class="project-content">

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="project-tech">

                ${project.technologies.map(tech =>
                    `<span>${tech}</span>`
                ).join("")}

            </div>

            <div class="project-buttons">

                <a href="${project.demo}" target="_blank" class="project-btn">
                    Live Demo
                </a>

                <a href="${project.github}" target="_blank" class="project-btn outline">
                    GitHub
                </a>

            </div>

        </div>

    `;

    projectContainer.appendChild(card);

});