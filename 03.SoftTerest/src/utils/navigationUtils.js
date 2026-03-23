import { userUtils } from "./userUtils.js";

export function updateNav(){
    const hasUser = userUtils.hasUser();
    const userNav = document.querySelectorAll("li[data-nav='user']");
    const guestNav = document.querySelectorAll("li[data-nav='guest']");


    if(hasUser) {
        userNav.forEach(li => li.style.display = "block");
        guestNav.forEach(li => li.style.display = "none");
    } else {
        userNav.forEach(li => li.style.display = "none");
        guestNav.forEach(li => li.style.display = "block");
    }
}