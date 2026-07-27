// script.js - Handles Hero Section Search & Event Listeners

document.addEventListener("DOMContentLoaded", () => {
    console.log("WorkLink Portal JS Loaded Successfully!");

    // Search Bar Event Listener
    const searchBtn = document.querySelector(".search-btn");

    if (searchBtn) {
        searchBtn.addEventListener("click", () => {
            const inputs = document.querySelectorAll(".search-input-group input");
            const jobQuery = inputs[0].value.trim();
            const locationQuery = inputs[1].value.trim();

            // Redirects to jobs.html with input parameters
            window.location.href = `pages/jobs.html?search=${encodeURIComponent(jobQuery)}&location=${encodeURIComponent(locationQuery)}`;
        });
    }
});