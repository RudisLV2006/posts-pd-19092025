const btn = document.getElementById("btn");
const input = document.getElementById("limit");
const list = document.getElementById("list");
const text = document.getElementById("text");


async function getPosts(){
    if(list.hasChildNodes) list.innerHTML = "";
    text.textContent = "Loading...";
    const url = `https://jsonplaceholder.typicode.com/posts?_limit=${input.value}`
    try {
        const response = await fetch(url);
        const json = await response.json();

        json.map(addPosts);
    } catch (error) {
        console.log(error)
    }
    text.textContent = "";
}

btn.addEventListener("click", getPosts)

function addPosts(post){
    const element = document.createElement("li");
    element.id = post.id;
    element.innerHTML = `<p>${post.title}</p>` + `<p>${post.body}</p>`;

    list.appendChild(element);
}