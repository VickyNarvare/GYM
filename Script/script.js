const varn = () => {
  const scrollUp = document.querySelector(".scroll-up");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 800) {
      scrollUp.classList.add("show-scroll");
    } else {
      scrollUp.classList.remove("show-scroll");
    }
  });
};
