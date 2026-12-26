
let users = JSON.parse(localStorage.getItem("users")) || [];
let posts = JSON.parse(localStorage.getItem("posts")) || [];
let currentUser = localStorage.getItem("currentUser") || "";

function saveData() {
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("posts", JSON.stringify(posts));
}

function register() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    if (!username || !password) {
        alert("Enter username and password");
        return;
    }

    if (users.find(u => u.username === username)) {
        alert("Username already exists");
        return;
    }

    users.push({ username, password });
    saveData();

    alert("Registration successful!");
}

function login() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    let user = users.find(u =>
        u.username === username && u.password === password
    );

    if (user) {
        currentUser = username;
        localStorage.setItem("currentUser", currentUser);
        showBlog();
    } else {
        document.getElementById("authMessage").innerText =
            "Invalid username or password";
    }
}

function logout() {
    localStorage.removeItem("currentUser");
    currentUser = "";
    location.reload();
}

function showBlog() {
    document.getElementById("auth").style.display = "none";
    document.getElementById("blog").style.display = "block";
    document.getElementById("currentUser").innerText = currentUser;
    displayPosts();
}

function createPost() {
    let title = document.getElementById("postTitle").value.trim();
    let content = document.getElementById("postContent").value.trim();

    if (!title || !content) {
        alert("Enter title and content");
        return;
    }

    posts.push({
        id: Date.now(),
        title,
        content,
        author: currentUser,
        comments: []
    });

    saveData();

    document.getElementById("postTitle").value = "";
    document.getElementById("postContent").value = "";

    displayPosts();
}

function displayPosts() {
    let container = document.getElementById("posts");
    container.innerHTML = "";

    posts.forEach(post => {
        let div = document.createElement("div");
        div.className = "post";

        let heading = document.createElement("h3");
        heading.textContent = post.title;

        let author = document.createElement("p");
        author.textContent = "By: " + post.author;

        let content = document.createElement("p");
        content.textContent = post.content;

        div.append(heading, author, content);

        if (post.author === currentUser) {
            let editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "edit";
            editBtn.onclick = () => editPost(post.id);

            let deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete";
            deleteBtn.onclick = () => deletePost(post.id);

            div.append(editBtn, deleteBtn);
        }

        let commentTitle = document.createElement("h4");
        commentTitle.textContent = "Comments";
        div.appendChild(commentTitle);

        post.comments.forEach(comment => {
            let commentDiv = document.createElement("div");
            commentDiv.className = "comment";
            commentDiv.textContent =
                comment.author + ": " + comment.text;
            div.appendChild(commentDiv);
        });

        let commentInput = document.createElement("input");
        commentInput.placeholder = "Write a comment...";
        commentInput.id = "comment-" + post.id;

        let commentBtn = document.createElement("button");
        commentBtn.textContent = "Add Comment";
        commentBtn.onclick = () => addComment(post.id);

        div.append(commentInput, commentBtn);
        container.appendChild(div);
    });
}

function editPost(id) {
    let post = posts.find(p => p.id === id);

    let newTitle = prompt("Enter new title:", post.title);
    if (newTitle === null) return;

    let newContent = prompt("Enter new content:", post.content);
    if (newContent === null) return;

    if (!newTitle.trim() || !newContent.trim()) {
        alert("Fields cannot be empty");
        return;
    }

    post.title = newTitle.trim();
    post.content = newContent.trim();

    saveData();
    displayPosts();
}

function deletePost(id) {
    if (confirm("Delete this post?")) {
        posts = posts.filter(p => p.id !== id);
        saveData();
        displayPosts();
    }
}

function addComment(id) {
    let input = document.getElementById("comment-" + id);
    let text = input.value.trim();

    if (!text) {
        alert("Write a comment first");
        return;
    }

    let post = posts.find(p => p.id === id);

    post.comments.push({
        author: currentUser,
        text: text
    });

    saveData();
    displayPosts();
}

// Automatically restore login
if (currentUser && users.find(u => u.username === currentUser)) {
    showBlog();
}
