import { siteModel } from "../models/siteModel.js";
import { renderCommunityPage } from "../views/communityView.js";
import { mountLayout } from "./baseController.js";

function bindCommunityGallery(items) {
  const gallery = document.getElementById("community-gallery");
  const viewerTrigger = document.getElementById("community-viewer-trigger");
  const featureImage = document.getElementById("community-feature-image");
  const featureTag = document.getElementById("community-feature-tag");
  const featureTitle = document.getElementById("community-feature-title");
  const featureCopy = document.getElementById("community-feature-copy");
  const lightbox = document.getElementById("community-lightbox");
  const lightboxImage = document.getElementById("community-lightbox-image");
  const lightboxTag = document.getElementById("community-lightbox-tag");
  const lightboxTitle = document.getElementById("community-lightbox-title");
  const lightboxCopy = document.getElementById("community-lightbox-copy");

  if (
    !gallery ||
    !viewerTrigger ||
    !featureImage ||
    !featureTag ||
    !featureTitle ||
    !featureCopy ||
    !lightbox ||
    !lightboxImage ||
    !lightboxTag ||
    !lightboxTitle ||
    !lightboxCopy
  ) {
    return;
  }

  const buttons = Array.from(gallery.querySelectorAll("[data-gallery-index]"));
  const closeTargets = Array.from(lightbox.querySelectorAll("[data-lightbox-close]"));
  const navTargets = Array.from(lightbox.querySelectorAll("[data-lightbox-direction]"));
  let activeIndex = 0;

  const updateFeature = (index) => {
    const item = items[index];

    if (!item) {
      return;
    }

    activeIndex = index;
    featureImage.setAttribute("src", item.src);
    featureImage.setAttribute("alt", item.alt);
    featureTag.textContent = item.tag;
    featureTitle.textContent = item.title;
    featureCopy.textContent = item.copy;
    viewerTrigger.setAttribute("data-active-index", String(index));

    buttons.forEach((button, buttonIndex) => {
      button.classList.toggle("is-active", buttonIndex === index);
    });
  };

  const updateLightbox = (index) => {
    const item = items[index];

    if (!item) {
      return;
    }

    activeIndex = index;
    lightboxImage.setAttribute("src", item.src);
    lightboxImage.setAttribute("alt", item.alt);
    lightboxTag.textContent = item.tag;
    lightboxTitle.textContent = item.title;
    lightboxCopy.textContent = item.copy;
    updateFeature(index);
  };

  const openLightbox = (index) => {
    updateLightbox(index);
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("has-lightbox-open");
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("has-lightbox-open");
  };

  const moveLightbox = (direction) => {
    const nextIndex = (activeIndex + direction + items.length) % items.length;
    updateLightbox(nextIndex);
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      openLightbox(Number(button.dataset.galleryIndex));
    });
  });

  viewerTrigger.addEventListener("click", () => {
    openLightbox(activeIndex);
  });

  viewerTrigger.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(activeIndex);
    }
  });

  closeTargets.forEach((target) => {
    target.addEventListener("click", closeLightbox);
  });

  navTargets.forEach((target) => {
    target.addEventListener("click", () => {
      moveLightbox(target.dataset.lightboxDirection === "next" ? 1 : -1);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) {
      return;
    }

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowRight") {
      moveLightbox(1);
    }

    if (event.key === "ArrowLeft") {
      moveLightbox(-1);
    }
  });

  updateFeature(0);
}

export const communityController = {
  init() {
    const community = siteModel.getCommunity();

    mountLayout(
      "community",
      renderCommunityPage({
        community,
        testimonials: siteModel.getTestimonials(),
      }),
    );

    bindCommunityGallery(community.gallery);
  },
};
