import { projects } from "../data-structures/projects-data.js";
import { getOptionStructure, getProjectStructure } from "../utils/structure.js";
import { getScreenSize } from "../utils/screensize.js";
import { scrollReveal } from "../utils/scrollReveal.js";

const projectsContainer = document.querySelector(".projects-container");
const select = document.querySelector("#projects select");
const loadMoreProjectButton = document.querySelector("#projects button");

let initialProjectCount = getInitialProjectscount();
let projectsToLoadCount = getProjectsToLoadCount();
let displayedProjects = projects.slice(0, initialProjectCount);
let filteredProjects = projects;
let currentScreensize = getScreenSize();

export const setupProjects = () => {
  displayProjects();
  createFilterOptions();
  select.addEventListener("change", filterProjects);
  window.addEventListener("resize", resize);
  loadMoreProjectButton.addEventListener("click", loadMoreProjects);
  animations();
};
const createFilterOptions = () => {
  const uniqueCategories = new Set(projects.map((project) => project.category));

  const categories = ["all", ...uniqueCategories];

  categories.map((category) => {
    const option = getOptionStructure(category);
    select.appendChild(option);
  });
};

const filterProjects = (e) => {
  const selectedCategory = e.target.value;

  if (selectedCategory === "all") {
    filteredProjects = projects;
  } else {
    filteredProjects = projects.filter(
      (project) => project.category === selectedCategory
    );
  }

  displayedProjects = filteredProjects.slice(0, initialProjectCount);
  displayProjects();
};

const displayProjects = () => {
  projectsContainer.innerHTML = "";

  displayedProjects.map((project) => {
    const projectStructure = getProjectStructure(project);

    projectsContainer.appendChild(projectStructure);
  });

  const hasMoreProjects = displayedProjects.length < filteredProjects.length;
  loadMoreProjectButton.classList.toggle("active", hasMoreProjects);
};

function getInitialProjectscount() {
  const screensize = getScreenSize();

  if (screensize === "desktop") {
    return 6;
  }

  if (screensize === "tablet") {
    return 4;
  }

  return 3;
}

function getProjectsToLoadCount() {
  const screensize = getScreenSize();

  if (screensize === "desktop") {
    return 3;
  }

  if (screensize === " tablet") {
    return 2;
  }

  return 1;
}

const resize = () => {
  const newScreenSize = getScreenSize();

  if (newScreenSize === currentScreensize) return;

  currentScreensize = newScreenSize;

  initialProjectCount = getInitialProjectscount();
  projectsToLoadCount = getProjectsToLoadCount();

  displayedProjects = projects.slice(0, initialProjectCount);
  displayProjects();
};

const loadMoreProjects = () => {
  const currentProjectCount = displayedProjects.length;

  const loadedProjects = filteredProjects.slice(
    currentProjectCount,
    currentProjectCount + projectsToLoadCount
  );

  displayedProjects.push(...loadedProjects);
  displayProjects();
};

const animations = () => {
  scrollReveal.reveal("#projects .header", {
    origin: "top",
    delay: 300,
  });

  scrollReveal.reveal(".projects-container", {
    origin: "bottom",
    delay: 400,
  });
};
