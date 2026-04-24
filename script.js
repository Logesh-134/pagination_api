const apiURL = "https://jsonplaceholder.typicode.com/posts";

const app = document.getElementById("app");
const loading = document.getElementById("loader");
const loadBtn = document.getElementById("loadMoreBtn");

let start = 0;
const limit = 10;
const total = 100;

// fetch posts using (Async Function)
async function fetchPosts() {
  loading.style.display = "block";
  loadBtn.disabled = true;

  try {
    const response = await fetch(`${apiURL}?_start=${start}&_limit=${limit}`);
    const data = await response.json();

    renderPosts(data); //call function and passed arguments

    start += limit;

    // Hide button when all 100 data is loaded
    if (start >= total) {
      loadBtn.style.display = "none";
    } else {
      loadBtn.disabled = false;
    }
  } catch (error) {
    console.error("Error:", error);
  }
  loading.style.display = "none";
}

// Render Posts
function renderPosts(posts) {
  posts.forEach((post) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
          <h3>${post.title}</h3>
          <p>${post.body}</p>
        `;

    app.appendChild(card);
  });
}

// Initial Load
fetchPosts();

// Load More Click
loadBtn.addEventListener("click", fetchPosts);


