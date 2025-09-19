const btn = document.getElementById("btn");
const input = document.getElementById("limit");
const list = document.getElementById("list");


async function getPosts(){
    const url = `jsonplaceholder.typicode.com/posts?_limit=${input.value}`
    try {
        const response = await fetch(url);
        const json = await response.json();

        json.map(addPosts);
    } catch (error) {
        console.log(error)
    }
}

btn.addEventListener("click", getPosts)

function addPosts(post){
    const element = document.createElement("li");
    element.id = post.id;
    element.innerHTML = post.title + " " + post.body;

    list.append(element);
}