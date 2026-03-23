import { userUtils } from "../utils/userUtils.js";

async function requester(method, endpoint, data){

    const option = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    }
    const user = userUtils.getUserData();

    if(user){
        option.headers["X-Authorization"] = user.accessToken;
    }

    if(data){
        option.body = JSON.stringify(data);
    }
    try {
        const responce = await fetch(endpoint,option);
        if(!responce.ok){
            if(responce.status === 403){
                return responce //todo 
            }
            const error = await responce.json();
            throw new Error(error.message);
        } else if (responce.status === 204){
            return responce;
        }
        return responce.json();
    } catch (error) {
        alert(error)
    }
}

function get(endpoint){
    return requester("GET", endpoint)
}

function post(endpoint, data){
    return requester("POST", endpoint, data)
}

function update(endpoint, data){
    return requester("PUT", endpoint, data)
}

function del(endpoint){
    return requester("DELETE", endpoint)
}

export const api = {
    get,
    post,
    update,
    del
};