const url = "./src/data/certificates.json";
const container = document.getElementById("container");
let certificates = [];
const home = document.getElementById("home");
const certificatesSection = document.getElementById("certificatesSection");
const main = document.getElementById("main");
const sections = document.getElementById("sections");

let selectedCategory = "All";
let searchTerm = "";

const certificateModal = document.getElementById("certificate-modal");
const certificateModalTitle = document.getElementById(
  "certificate-modal-title",
);
const certificateModalImage = document.getElementById(
  "certificate-modal-image",
);

function toggleSection() {
  home.classList.toggle("d-none");
  certificatesSection.classList.toggle("d-none");
  sections.classList.toggle("d-none");
}

function goToHome() {
  if (home.classList.contains("d-none")) {
    toggleSection();
  }
}

function downloadCv(route, name) {
  const link = document.createElement("a");
  link.href = route;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function fetchData() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid certificates data format");
    }

    certificates = data;
    applyFilters();
  } catch (err) {
    console.error("Error fetching certificates:", err);
  }
}

fetchData();

function printCertificates(data) {
  container.innerHTML = "";

  data.forEach((cert) => {
    const card = document.createElement("article");
    card.className = "certificate-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View certificate: ${cert.name}`);

    const cardImg = document.createElement("img");
    cardImg.src = cert.img;
    cardImg.alt = cert.name;

    const cardOverlay = document.createElement("div");
    cardOverlay.className = "certificate-overlay";
    cardOverlay.textContent = cert.name;

    card.appendChild(cardImg);
    card.appendChild(cardOverlay);

    container.appendChild(card);
  });
}

function openImageModal(card) {
  if (!window.matchMedia("(min-width: 768px)").matches) {
    return;
  }

  const image = card.querySelector("img");
  const title = card.querySelector(".certificate-overlay, .project-overlay");

  certificateModalTitle.textContent = title.textContent.trim();
  certificateModalImage.src = image.src;
  certificateModalImage.alt = image.alt;

  const modal = bootstrap.Modal.getOrCreateInstance(certificateModal);
  modal.show();
}

main.addEventListener("click", (event) => {
  const card = event.target.closest(".certificate-card, .project-card");

  if (card) {
    openImageModal(card);
  }
});

main.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") {
    return;
  }

  const card = event.target.closest(".certificate-card, .project-card");

  if (card) {
    event.preventDefault();
    openImageModal(card);
  }
});

function applyFilters() {
  const filteredCertificates = certificates.filter((cert) => {
    const matchesCategory =
      selectedCategory === "All" || cert.category === selectedCategory;

    const matchesSearch = cert.name.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  if (filteredCertificates.length === 0) {
    container.innerHTML = `
      <p class="no-certificates-message">
        No certificates found
      </p>
    `;
    return;
  }

  printCertificates(filteredCertificates);
}

function filter(category) {
  selectedCategory = category;
  applyFilters();
}

function searchCertificate(value) {
  searchTerm = value.toLowerCase().trim();
  applyFilters();
}
