const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const notice = document.querySelector("#whatsapp-notice");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
  navigation.classList.toggle("is-open", !isOpen);
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 30);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const message = "¡Hola! Estuve viendo El Encuentro Delta y quisiera consultar por disponibilidad, tarifas y reservas. ¡Gracias!";
if (/^[1-9]\d{7,14}$/.test(WHATSAPP_NUMBER)) {
  document.querySelectorAll(".whatsapp-link").forEach((link) => {
    const linkMessage = link.dataset.whatsappMessage || message;
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(linkMessage)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
  notice.hidden = true;
} else if (WHATSAPP_NUMBER) {
  console.error("WHATSAPP_NUMBER debe contener entre 8 y 15 dígitos internacionales, sin espacios ni símbolos.");
}

if (SITE_URL) {
  try {
    const url = new URL(SITE_URL);
    if (!["http:", "https:"].includes(url.protocol)) throw new Error("Protocolo inválido");
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = url.href;
    document.head.append(canonical);
    [["og:url", url.href], ["og:image", new URL("assets/cabana-delta-tigre.webp", url).href]].forEach(([property, content]) => {
      const meta = document.createElement("meta");
      meta.setAttribute("property", property);
      meta.content = content;
      document.head.append(meta);
    });
  } catch (error) {
    console.error("SITE_URL debe ser una URL pública absoluta válida.", error);
  }
}

document.querySelector("#year").textContent = new Date().getFullYear();

const dialog = document.querySelector(".lightbox");
const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
const dialogImage = dialog.querySelector("img");
const caption = dialog.querySelector("figcaption");
let currentImage = 0;
let opener;

function showImage(index) {
  currentImage = (index + galleryItems.length) % galleryItems.length;
  const image = galleryItems[currentImage].querySelector("img");
  dialogImage.src = image.currentSrc || image.src;
  dialogImage.alt = image.alt;
  caption.textContent = `${String(currentImage + 1).padStart(2, "0")} / ${String(galleryItems.length).padStart(2, "0")} — ${image.alt}`;
}
galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    opener = item;
    showImage(index);
    dialog.showModal();
  });
});
dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
dialog.querySelector(".lightbox-prev").addEventListener("click", () => showImage(currentImage - 1));
dialog.querySelector(".lightbox-next").addEventListener("click", () => showImage(currentImage + 1));
dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showImage(currentImage - 1);
  if (event.key === "ArrowRight") showImage(currentImage + 1);
  if (event.key === "Escape") {
    event.preventDefault();
    dialog.close();
  }
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => opener?.focus());
