import { siteModel } from "../models/siteModel.js";
import { renderHomePage } from "../views/homeView.js";
import { mountLayout } from "./baseController.js";

function initSlider() {
  const slider = document.querySelector(".slider");

  if (!slider) {
    return;
  }

  const track = slider.querySelector(".slider__track");
  const slides = Array.from(slider.querySelectorAll(".slide"));
  const dots = Array.from(slider.querySelectorAll(".slider__dot"));
  const prevButton = slider.querySelector('[data-direction="prev"]');
  const nextButton = slider.querySelector('[data-direction="next"]');

  if (!track || !slides.length || !dots.length || !prevButton || !nextButton) {
    return;
  }

  let activeIndex = 0;
  let autoplayId = null;

  const updateSlider = (nextIndex) => {
    activeIndex = (nextIndex + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;

    slides.forEach((slide, index) => {
      slide.setAttribute("aria-hidden", String(index !== activeIndex));
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === activeIndex);
    });
  };

  const restartAutoplay = () => {
    window.clearInterval(autoplayId);
    autoplayId = window.setInterval(() => {
      updateSlider(activeIndex + 1);
    }, 4200);
  };

  prevButton.addEventListener("click", () => {
    updateSlider(activeIndex - 1);
    restartAutoplay();
  });

  nextButton.addEventListener("click", () => {
    updateSlider(activeIndex + 1);
    restartAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIndex = Number(dot.dataset.slide);
      updateSlider(targetIndex);
      restartAutoplay();
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      window.clearInterval(autoplayId);
    } else {
      restartAutoplay();
    }
  });

  updateSlider(activeIndex);
  restartAutoplay();
}

export const homeController = {
  init() {
    mountLayout(
      "home",
      renderHomePage({
        slides: siteModel.getSlides(),
        stats: siteModel.getStats(),
        services: siteModel.getFeaturedServices(),
        schedule: siteModel.getSchedule(),
        testimonials: siteModel.getTestimonials(),
        about: siteModel.getAbout(),
        contact: siteModel.getContact(),
      }),
    );

    initSlider();
  },
};
