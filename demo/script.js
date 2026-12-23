const apiURL = "https://jsonplaceholder.typicode.com/posts";

const postsContainer = document.getElementById("posts-container");

// Fetch all posts from API
async function fetchPosts() {

    try {

        // Send request to API
        const response = await fetch(apiURL);

        // Check response
        if (!response.ok) {
            throw new Error("Failed to fetch posts");
        }

        // Convert response into JSON
        const posts = await response.json();

        // Clear loading message
        postsContainer.innerHTML = "";

        // Display all posts
        posts.forEach(post => {

            const postCard = document.createElement("div");

            postCard.classList.add("post-card");

            postCard.innerHTML = `
                <span class="post-id">
                    Post ID: ${post.id} | User ID: ${post.userId}
                </span>

                <h3>${post.title}</h3>

                <p>${post.body}</p>
            `;

            postsContainer.appendChild(postCard);

        });

    } catch (error) {

        postsContainer.innerHTML =
            `<p class="error">${error.message}</p>`;

        console.error(error);
    }
}

// Call function
fetchPosts();