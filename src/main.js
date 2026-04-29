const hamb = document.querySelector("#hamb");
const popup = document.querySelector("#popup");
const menu = document.querySelector("#menu").cloneNode(1);
const topBtn = document.querySelector("#backToTop");
const body = document.body;
const logo = document.querySelector(".logo");
const projects = document.querySelector(".projects");
// слушатель на клик по меню бургер
hamb.addEventListener("click", hambHandler);

function hambHandler(e) {
  e.preventDefault();
  popup.classList.toggle("open");
  hamb.classList.toggle("active");
  body.classList.toggle("noscroll");
  popupRender();
}

function popupRender() {
  popup.appendChild(menu);

  // обработчики на ссылки меню
  const links = popup.querySelectorAll("a[href^='#']");
  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }

      // закрытие попап
      popup.classList.remove("open");
      hamb.classList.remove("active");
      body.classList.remove("noscroll");
    });
  });
}
// прокрутка вверх logo click
logo.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// прокрутка вверх back to top
topBtn.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });

  // закрыть попап если он открыт
  popup.classList.remove("open");
  hamb.classList.remove("active");
  body.classList.remove("noscroll");
});

projects.addEventListener("click", (e) => {
  e.preventDefault();
  alert("Coming soon...");
});
