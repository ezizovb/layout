document.addEventListener("DOMContentLoaded", () => {
  /* --------- burger --------- */

  const burger = document.getElementById("burgerBtn");
  const menu = document.getElementById("mobileMenu");
  const menuLinks = document.querySelectorAll(".nav__link");

  if (!burger || !menu) {
    console.error("Burger или menu не найдены в DOM");
    return;
  }

  // on/off
  burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    menu.classList.toggle("active");

    // scroll block
    document.body.style.overflow = menu.classList.contains("active")
      ? "hidden"
      : "";
  });

  // Закрытие меню
  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("active");
      burger.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  /* --------- footer_acc --------- */

  const accordions = document.querySelectorAll(".accordion");

  accordions.forEach((acc) => {
    const header = acc.querySelector(".accordion__header");

    if (!header) return;

    header.addEventListener("click", () => {
      if (window.innerWidth > 992) return;

      acc.classList.toggle("active");
      // по очереди
      accordions.forEach((other) => {
        if (other !== acc) {
          other.classList.remove("active");
        }
      });
    });
  });
});
