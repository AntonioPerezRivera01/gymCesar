import { aboutController } from "./controllers/aboutController.js";
import { communityController } from "./controllers/communityController.js";
import { contactController } from "./controllers/contactController.js";
import { homeController } from "./controllers/homeController.js";
import { servicesController } from "./controllers/servicesController.js";

const controllers = {
  about: aboutController,
  community: communityController,
  contact: contactController,
  home: homeController,
  services: servicesController,
};

const currentPage = document.body.dataset.page || "home";

controllers[currentPage]?.init();
