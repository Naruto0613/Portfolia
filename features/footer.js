import { socialLinks } from "../data-structures/links-data.js";
import { sectionsData } from "../data-structures/sections-data.js";
import {
  getNavLinkStructure,
  getSocialLinkStructure,
} from "../utils/structure.js";

const footerLinks = document.querySelector("footer .links");
const socialsContainer = document.querySelector("footer .socials");

export const setupFooter = () => {
  sectionsData.map((secion) => {
    const navLink = getNavLinkStructure(secion);
    footerLinks.appendChild(navLink);
  });

  socialLinks.forEach((link) => {
    const socialLink = getSocialLinkStructure(link);
    socialsContainer.appendChild(socialLink);
  });
};
