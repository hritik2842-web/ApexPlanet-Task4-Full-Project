
/* =========================
   DEVSPACE - TASK 4
   JavaScript Functionality
========================= */

// Toast notification
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.querySelector(".navbar nav");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});

navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navMenu.classList.remove("show"));
});

// =========================
// TO-DO LIST + LOCAL STORAGE
// =========================

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyTasks = document.getElementById("emptyTasks");
const taskCount = document.getElementById("taskCount");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

let tasks = JSON.parse(localStorage.getItem("devspaceTasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("devspaceTasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item" + (task.completed ? " completed" : "");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Complete task");

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-task";
        deleteBtn.textContent = "×";
        deleteBtn.setAttribute("aria-label", "Delete task");

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
            showToast("Task deleted!");
        });

        li.append(checkbox, text, deleteBtn);
        taskList.appendChild(li);
    });

    const remaining = tasks.filter(task => !task.completed).length;
    const completed = tasks.filter(task => task.completed).length;
    const total = tasks.length;

    taskCount.textContent = `${remaining} task${remaining !== 1 ? "s" : ""} remaining`;

    const percentage = total ? Math.round((completed / total) * 100) : 0;
    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "% completed";

    emptyTasks.classList.toggle("hidden", filteredTasks.length !== 0);
}

taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const text = taskInput.value.trim();
    if (!text) return;

    tasks.unshift({
        id: Date.now(),
        text: text,
        completed: false
    });

    saveTasks();
    taskInput.value = "";
    currentFilter = "all";

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === "all");
    });

    renderTasks();
    showToast("Task added successfully!");
});

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        currentFilter = button.dataset.filter;
        renderTasks();
    });
});

renderTasks();

// =========================
// PRODUCT LISTING
// =========================

const products = [
    { id: 1, name: "Wireless Headphones", category: "Electronics", price: 2499, rating: 4.8, emoji: "🎧" },
    { id: 2, name: "Smart Watch", category: "Electronics", price: 3999, rating: 4.6, emoji: "⌚" },
    { id: 3, name: "Mechanical Keyboard", category: "Accessories", price: 2999, rating: 4.7, emoji: "⌨️" },
    { id: 4, name: "Gaming Mouse", category: "Accessories", price: 1499, rating: 4.5, emoji: "🖱️" },
    { id: 5, name: "Bluetooth Speaker", category: "Electronics", price: 1999, rating: 4.4, emoji: "🔊" },
    { id: 6, name: "Premium Backpack", category: "Lifestyle", price: 1799, rating: 4.3, emoji: "🎒" },
    { id: 7, name: "Desk Lamp", category: "Lifestyle", price: 999, rating: 4.2, emoji: "💡" },
    { id: 8, name: "USB-C Hub", category: "Accessories", price: 1299, rating: 4.6, emoji: "🔌" },
    { id: 9, name: "Smart Phone", category: "Electronics", price: 24999, rating: 4.9, emoji: "📱" }
];

const productGrid = document.getElementById("productGrid");
const searchProduct = document.getElementById("searchProduct");
const categoryFilter = document.getElementById("categoryFilter");
const sortProducts = document.getElementById("sortProducts");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");
const noProducts = document.getElementById("noProducts");

function renderProducts() {
    let filtered = [...products];

    // Search
    const search = searchProduct.value.toLowerCase().trim();

    if (search) {
        filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search)
        );
    }

    // Category
    if (categoryFilter.value !== "all") {
        filtered = filtered.filter(product =>
            product.category === categoryFilter.value
        );
    }

    // Price filter
    filtered = filtered.filter(product =>
        product.price <= Number(priceRange.value)
    );

    // Sorting
    if (sortProducts.value === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortProducts.value === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortProducts.value === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    productGrid.innerHTML = "";

    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="category-label">${product.category}</div>
                <div class="rating">★ ${product.rating} / 5.0</div>
                <div class="product-bottom">
                    <span class="price">₹${product.price.toLocaleString("en-IN")}</span>
                    <button class="add-cart">Add to Cart</button>
                </div>
            </div>
        `;

        card.querySelector(".add-cart").addEventListener("click", () => {
            showToast(product.name + " added to cart!");
        });

        productGrid.appendChild(card);
    });

    noProducts.classList.toggle("hidden", filtered.length !== 0);
}

searchProduct.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
sortProducts.addEventListener("change", renderProducts);

priceRange.addEventListener("input", () => {
    priceValue.textContent = Number(priceRange.value).toLocaleString("en-IN");
    renderProducts();
});

renderProducts();

// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !message) {
        showToast("Please fill all fields.");
        return;
    }

    // Demo form: no backend is connected
    showToast("Thank you, " + name + "! Demo message submitted.");
    contactForm.reset();
});
