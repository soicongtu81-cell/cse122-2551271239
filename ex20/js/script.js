const effectImage = document.querySelector(".effect-image");
const effectButtons = document.querySelectorAll(".effect-button");

const effectClasses = [
  "is-gray",
  "is-xray",
  "is-invert",
  "is-flip-h",
  "is-flip-v",
  "is-glow",
  "is-shadow",
  "is-bold-shadow",
  "is-drop-shadow",
  "is-blur",
  "is-wave",
  "is-mask",
  "is-alpha"
];

effectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const effectName = button.dataset.effect;
    const effectClass = `is-${effectName}`;

    effectButtons.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");

    effectImage.classList.remove(...effectClasses);
    effectImage.classList.add(effectClass);
  });
});
