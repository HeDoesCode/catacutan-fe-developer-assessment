let homeBtn = document.getElementById("home_btn");
let trendingBtn = document.getElementById("trending_btn");

let homeSection = document.getElementById("home");
let trendingSection = document.getElementById("trending");

function handlePageChange(page) {
  if (page === "trending") {
    homeSection.style.display = "none";
    trendingSection.style.display = "";
    homeBtn.classList.remove("active");
    trendingBtn.classList.add("active");
  } else {
    homeSection.style.display = "";
    trendingSection.style.display = "none";
    homeBtn.classList.add("active");
    trendingBtn.classList.remove("active");
  }
}

handlePageChange("home");

homeBtn.addEventListener("click", () => handlePageChange("home"));
trendingBtn.addEventListener("click", () => handlePageChange("trending"));
