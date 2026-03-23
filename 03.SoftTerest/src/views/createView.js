import { dataService } from "../api/dataService.js"

const createSection = document.querySelector("div[data-section='create']");
const main = document.querySelector("main");

let context = null;
export function showCreateView(ctx){
    main.replaceChildren(createSection)
    context = ctx
    document.querySelector("form").addEventListener("submit", onSubmit);
} 

async function onSubmit(e){
    e.preventDefault();

    const formData = new FormData(e.target);
    const { title, description, imageURL } = Object.fromEntries(formData);

    if(!title || !description || !imageURL){
        return alert("OPS");
    }

   await dataService.create({title, description, img: imageURL});
   context.goTo("/dashboard");
}