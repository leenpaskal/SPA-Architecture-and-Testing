import { dataService } from "../api/dataService.js";
import { userUtils } from "../utils/userUtils.js";

const detailsView = document.querySelector("div[data-section='details']");
const main = document.querySelector("main");
let context = null;
export async function showDetailsView(ctx, params){
    context = ctx;
    main.replaceChildren(detailsView);
    const id = params[0];
    const idea = await dataService.getIdeaById(id);
    const user = userUtils.getUserData();
    const hasOwner = user && user.id === idea._ownerId;
    //const hasOwner = userUtils.getUserData().id === idea._ownerId
    detailsView.innerHTML = createIdea(idea, hasOwner)
    hasOwner && detailsView.querySelector("a").addEventListener("click", onDelete);
}

function createIdea(idea, hasOwner){
    return `
    <img class="det-img" src=${idea.img} />
        <div class="desc">
            <h2 class="display-5">${idea.title}</h2>
            <p class="infoType">Description:</p>
            <p class="idea-description">${idea.description}</p>
        </div>
        <div class="text-center">
            ${hasOwner ? `<a class="btn detb" data-id=${idea._id} href="/details/${idea._id}">Delete</a>` : ``}
        </div>
    `
}

async function onDelete(e) {
    e.preventDefault();
    const id = e.target.dataset.id
    await dataService.delIdea(id);
    context.goTo("/dashboard");
}