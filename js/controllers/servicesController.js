import { siteModel } from "../models/siteModel.js";
import { renderServicesPage } from "../views/servicesView.js";
import { mountLayout } from "./baseController.js";

export const servicesController = {
  init() {
    mountLayout(
      "services",
      renderServicesPage({
        services: siteModel.getServices(),
        plans: siteModel.getPlans(),
        schedule: siteModel.getSchedule(),
        signaturePoints: siteModel.getSignaturePoints(),
      }),
    );
  },
};
