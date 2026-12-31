"use strict";

document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const filterBar = document.querySelector(".filter-bar");
const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
const projects = Array.from(document.querySelectorAll(".project-card"));
const status = document.getElementById("filter-status");

if (filterBar && filterButtons.length && projects.length) {
  filterBar.hidden = false;
  const applyFilter = (filter) => {
    let count = 0;
    projects.forEach((project) => {
      const matches = filter === "all" || project.dataset.categories.split(" ").includes(filter);
      project.hidden = !matches;
      if (matches) count++;
    });
    filterButtons.forEach((button) => {
      const selected = button.dataset.filter === filter;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    if (status) status.textContent = count + (count === 1 ? " project shown." : " projects shown.");
  };
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });
  window.addEventListener("hashchange", () => {
    const anchor = document.getElementById(location.hash.slice(1));
    if (anchor && anchor.classList.contains("project-card") && anchor.hidden) {
      applyFilter("all");
      anchor.scrollIntoView();
    }
  });
}
const themeToggle = document.getElementById("theme-toggle");

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-pressed",
            String(theme === "dark")
        );
    }

    localStorage.setItem("portfolio-theme", theme);
}

setTheme(localStorage.getItem("portfolio-theme") || "light");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const current = document.documentElement.dataset.theme;
        setTheme(current === "dark" ? "light" : "dark");
    });
}
function initializeTheme() {
    const themeToggle = document.getElementById("theme-toggle");

    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "light";
    } catch (error) {
        console.warn("Theme storage unavailable");
    }

    function setTheme(theme) {
        document.documentElement.dataset.theme = theme;

        if (themeToggle) {
            themeToggle.setAttribute(
                "aria-pressed",
                String(theme === "dark")
            );
        }

        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch (error) {}
    }

    setTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const current = document.documentElement.dataset.theme;
            setTheme(current === "dark" ? "light" : "dark");
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeTheme);
} else {
    initializeTheme();
}
