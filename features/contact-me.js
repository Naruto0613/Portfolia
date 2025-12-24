import { socialLinks } from "../data-structures/links-data.js";
import { getSocialLinkStructure } from "../utils/structure.js";
import { scrollReveal } from "../utils/scrollReveal.js";
const socialsContainer = document.querySelector("#contact-me .socials");
const form = document.querySelector("#form");
const submitButton = document.querySelector("#contact-me button");
export const setupContactMe = () => {
  socialLinks.map((link) => {
    const socialLink = getSocialLinkStructure(link);
    socialsContainer.appendChild(socialLink);
  });

  form.addEventListener("submit", sendEmail);
  animations();
};

const sendEmail = async (e) => {
  e.preventDefault();
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  try {
    await emailjs.sendform(
      "service_nukdno3",
      "template_xk5dmf4",
      "#form",
      "VgKHxGRWiboT5_nY1"
    );
    alert("Message sent succesfully");
  } catch (error) {
    alert("Message not sent (service error)");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send Message";
    form.reset();
  }
};

const animations = () => {
  scrollReveal.reveal("#contact-me h2", {
    origin: "top",
    delay: 300,
  });

  scrollReveal.reveal("#contact-me .content form", {
    origin: "left",
    delay: 400,
  });

  scrollReveal.reveal("#contact-me .content .info", {
    origin: "right",
    delay: 400,
  });
};
