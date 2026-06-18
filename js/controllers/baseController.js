import { siteModel } from "../models/siteModel.js";
import { bindMobileMenu, renderFooter, renderHeader, syncFooterYear } from "../views/layoutView.js";

export function mountLayout(currentPage, contentMarkup) {
  const brand = siteModel.getBrand();
  const navigation = siteModel.getNavigation();
  const contact = siteModel.getContact();

  const header = document.getElementById("site-header");
  const main = document.getElementById("page-content");
  const footer = document.getElementById("site-footer");

  if (!header || !main || !footer) {
    return;
  }

  header.innerHTML = renderHeader({ brand, navigation, currentPage });
  main.innerHTML = contentMarkup;
  footer.innerHTML = renderFooter({ brand, navigation, contact });

  bindMobileMenu();
  syncFooterYear();
}
