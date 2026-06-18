import { siteModel } from "../models/siteModel.js";
import { renderAboutPage } from "../views/aboutView.js";
import { mountLayout } from "./baseController.js";

export const aboutController = {
  init() {
    mountLayout(
      "about",
      renderAboutPage({
        about: siteModel.getAbout(),
      }),
    );
  },
};
