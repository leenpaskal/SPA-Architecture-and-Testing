import { routing } from "./src/utils/routing.js";
import { updateNav } from "./src/utils/navigationUtils.js";

Array.from(document.querySelectorAll("div[data-section]")).forEach(section => section.remove());


routing.goTo("/");
updateNav();


