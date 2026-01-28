// ==============================
// Blog posts data
// ==============================
let posts = [
  {
    title: "The Future of Technology",
    content: "Technology is evolving rapidly, shaping the way we live, work, and interact with the world.",
    image: "images/tech.jpeg",
    likes: 0
  },
  {
    title: "Life Lessons Learned",
    content: "Life is a journey of continuous learning, and every experience teaches us something valuable.",
    image: "images/life.jpeg",
    likes: 0
  },
  {
    title: "Creative Thinking Hacks",
    content: "Boost your creativity by changing your environment, exploring new hobbies, and challenging assumptions.",
    image: "images/creativity.jpeg",
    likes: 0
  }
];

// ==============================
// Render posts
// ==============================
function renderPosts() {
  const blogContainer = document.getElementById("blogContainer");
  blogContainer.innerHTML = "";

  posts.forEach((post, index) => {
    blogContainer.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">
          <img src="${post.image}" class="card-img-top" alt="${post.title}">
          <div class="card-body">
            <h5 class="card-title">${post.title}</h5>
            <p class="card-text">${post.content.substring(0, 80)}...</p>

            <button class="btn btn-warning mb-2" onclick="showDetails(${index})">
              Read More
            </button>

            <div>
              <i class="bi bi-heart fs-4 text-danger like-btn"
                 onclick="likePost(${index}, this)"></i>
              <span id="likeCount${index}">${post.likes}</span> Likes
            </div>
          </div>
        </div>
      </div>
    `;
  });
}

// ==============================
// Show modal details
// ==============================
function showDetails(index) {
  const post = posts[index];
  document.getElementById("postModalLabel").innerText = post.title;
  document.getElementById("postModalBody").innerHTML = `
    <img src="${post.image}" class="img-fluid mb-3">
    <p>${post.content}</p>
  `;
  new bootstrap.Modal(document.getElementById("postModal")).show();
}

// ==============================
// Like post
// ==============================
function likePost(index, element) {
  posts[index].likes++;
  document.getElementById(`likeCount${index}`).innerText = posts[index].likes;
  element.classList.add("liked");
  setTimeout(() => element.classList.remove("liked"), 300);
}

// ==============================
// Add new post (UPLOAD IMAGE)
// ==============================
document.getElementById("addPostForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("newTitle").value.trim();
  const content = document.getElementById("newContent").value.trim();
  const fileInput = document.getElementById("newImageFile");
  const file = fileInput.files[0];

  if (!title || !content || !file) {
    alert("Please fill all fields and select an image");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    posts.push({
      title,
      content,
      image: event.target.result, // Base64 image
      likes: 0
    });
    renderPosts();
    document.getElementById("addPostForm").reset();
  };
  reader.readAsDataURL(file);
});

// ==============================
// Floating bubbles animation
// ==============================
function createBubbles(num = 5) {
  const colors = ["#ff6f61", "#ffb347", "#43e97b", "#38f9d7", "#ffcc33"];
  for (let i = 0; i < num; i++) {
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    const size = Math.random() * 40 + 20;
    bubble.style.width = bubble.style.height = size + "px";
    bubble.style.left = Math.random() * window.innerWidth + "px";
    bubble.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    bubble.style.animationDuration = Math.random() * 8 + 6 + "s";
    document.body.appendChild(bubble);
    bubble.addEventListener("animationend", () => bubble.remove());
  }
}
setInterval(createBubbles, 1000);

// ==============================
// Contact form
// ==============================
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("formAlert").innerHTML =
    "<span class='text-success fw-bold'>Message sent successfully!</span>";
  this.reset();
});

// Initial load
renderPosts();
