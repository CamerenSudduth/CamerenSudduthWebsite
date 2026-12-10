const projects = [
    {
        title: "Algorithm Visualizer",
        category: "Interactive web app",
        summary: "An interactive way to explore how sorting and searching algorithms work, one step at a time.",
        highlights: [
            "Run and control visualizations with play, pause, reset, and speed controls.",
            "Try random or custom input arrays.",
            "Explore sorting and searching algorithms alongside their time and space complexity."
        ],
        tools: ["JavaScript", "React", "CSS"],
        repository: "",
        accent: "mint"
    },
    {
        title: "License Plate Recognition",
        category: "Computer vision · Team project",
        summary: "A camera-based program that reads license plates and checks them against a configured alert list.",
        highlights: [
            "Uses a camera feed and optical character recognition to read plates.",
            "Shows a visual alert when a scanned plate matches a reported plate.",
            "Built as a team project for a Raspberry Pi and webcam setup."
        ],
        tools: ["Python", "OpenCV", "Pytesseract", "Pillow"],
        repository: "",
        accent: "peach"
    },
    {
        title: "Alpha University Database",
        category: "Database · Team project",
        summary: "A university database project with PHP pages for working with records stored in MySQL.",
        highlights: [
            "Create, search, and delete records through database-backed pages.",
            "Uses relational tables and foreign keys to connect records.",
            "Includes input checks for numeric, date, and related-record values."
        ],
        tools: ["PHP", "MySQL", "SQL", "HTML"],
        repository: "https://github.com/CamerenSudduth/DBMS-Project",
        accent: "lavender"
    },
    {
        title: "Hospital Triage System",
        category: "Data structures · Team project",
        summary: "A Java program for registering patients, organizing triage, and recording treatment activity.",
        highlights: [
            "Organizes patient and treatment records in a console application.",
            "Reads and writes patient and treatment data using CSV files.",
            "Includes sample workloads and performance timing tools."
        ],
        tools: ["Java", "CSV", "Data structures"],
        repository: "https://github.com/CamerenSudduth/DataStructuresFinalProject",
        accent: "blue"
    },
    {
        title: "Warehouse Logistics Structures",
        category: "Advanced data structures · Team project",
        summary: "A Java project modeling warehouse locations, inventory, shipments, and delivery routes.",
        highlights: [
            "Models warehouse, shipment, order, and supply station entities.",
            "Implements tree, map, and graph structures, including an AVL tree and weighted graph.",
            "Uses shared utilities and test programs to exercise the structures."
        ],
        tools: ["Java", "AVL trees", "Hash maps", "Weighted graphs"],
        repository: "",
        accent: "gold"
    },
    {
        title: "Job Application App",
        category: "Application project",
        summary: "An application project focused on organizing job application information.",
        highlights: ["A separate project repository for the job application app."],
        tools: [],
        repository: "",
        accent: "lavender"
    },
    {
        title: "Computer Architecture Project",
        category: "Course project",
        summary: "A course project repository for source code and version control.",
        highlights: ["The repository is set up to track project source code and changes."],
        tools: [],
        repository: "https://github.com/CamerenSudduth/Computer-Architecture-Project-Fall-2026",
        accent: "blue"
    },
    {
        title: "HTML Winter Practice",
        category: "Collaborative web practice",
        summary: "A collaborative front-end practice project built with Diana.",
        highlights: ["A shared space for practicing HTML, CSS, and JavaScript."],
        tools: ["HTML", "CSS", "JavaScript"],
        repository: "https://github.com/CamerenSudduth/HTML-Winter-Practice-Cam-and-Diana",
        accent: "peach"
    }
];

const track = document.querySelector("#project-track");
const dialog = document.querySelector("#project-dialog");

function makeProjectCard(project, duplicate = false) {
    const card = document.createElement("article");
    card.className = `project-card project-card--${project.accent}`;
    if (duplicate) card.setAttribute("aria-hidden", "true");

    const button = document.createElement("button");
    button.className = "project-card-button";
    button.type = "button";
    button.tabIndex = duplicate ? -1 : 0;
    button.setAttribute("aria-label", `View details for ${project.title}`);
    button.innerHTML = `
        <span class="project-card-topline"><span>${project.category}</span><span aria-hidden="true">↗</span></span>
        <span class="project-card-mark" aria-hidden="true">${project.title.slice(0, 2).toUpperCase()}</span>
        <span class="project-card-title">${project.title}</span>
        <span class="project-card-summary">${project.summary}</span>
        <span class="project-card-footer">Explore project <span aria-hidden="true">→</span></span>
    `;
    button.addEventListener("click", () => openProject(project));
    card.append(button);
    return card;
}

function openProject(project) {
    document.querySelector("#dialog-category").textContent = project.category;
    document.querySelector("#dialog-title").textContent = project.title;
    document.querySelector("#dialog-description").textContent = project.summary;

    const highlights = document.querySelector("#dialog-highlights");
    highlights.replaceChildren(...project.highlights.map((highlight) => {
        const item = document.createElement("li");
        item.textContent = highlight;
        return item;
    }));

    const tags = document.querySelector("#dialog-tags");
    tags.replaceChildren(...project.tools.map((tool) => {
        const tag = document.createElement("span");
        tag.className = "dialog-tag";
        tag.textContent = tool;
        return tag;
    }));

    const repository = document.querySelector("#dialog-repo");
    if (project.repository) {
        repository.href = project.repository;
        repository.hidden = false;
    } else {
        repository.removeAttribute("href");
        repository.hidden = true;
    }
    document.querySelector("#projects").classList.add("is-paused");
    dialog.showModal();
}

function makeProjectSet(duplicate = false) {
    const set = document.createElement("div");
    set.className = "project-set";
    if (duplicate) {
        set.setAttribute("aria-hidden", "true");
        set.inert = true;
    }
    projects.forEach((project) => set.append(makeProjectCard(project, duplicate)));
    return set;
}

track.append(makeProjectSet(), makeProjectSet(true));

document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => document.querySelector("#projects").classList.remove("is-paused"));
