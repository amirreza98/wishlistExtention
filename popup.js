const CATEGORY_STORAGE_KEY = "categories";

function getElement(id) {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Element with id "${id}" not found`);
  }
  return el;
}

function generateId() {
  return Date.now().toString() + "-" + Math.random().toString(16).slice(2);
}

function loadCategories() {
  return new Promise((resolve) => {
    chrome.storage.sync.get([CATEGORY_STORAGE_KEY], (result) => {
      const categories = result[CATEGORY_STORAGE_KEY] || [];
      resolve(categories);
    });
  });
}

function saveCategories(categories) {
  return new Promise((resolve) => {
    chrome.storage.sync.set({ [CATEGORY_STORAGE_KEY]: categories }, () =>
      resolve()
    );
  });
}

async function renderCategories() {
  const categoryList = getElement("category-list");
  categoryList.innerHTML = "";

  const categories = await loadCategories();

  categories.forEach((cat) => {
    const li = document.createElement("li");
    li.className = "category-item";

    const nameSpan = document.createElement("span");
    nameSpan.className = "category-name";
    nameSpan.textContent = cat.name;

    // رفتن به صفحه لینک‌های همین کتگوری
    nameSpan.addEventListener("click", () => {
      window.location.href =
        "category.html?categoryId=" +
        encodeURIComponent(cat.id) +
        "&name=" +
        encodeURIComponent(cat.name);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const updated = categories.filter((c) => c.id !== cat.id);
      await saveCategories(updated);

      // لینک‌های این کتگوری رو هم پاک کن
      chrome.storage.sync.remove("links_" + cat.id, () => {
        renderCategories();
      });
    });

    li.appendChild(nameSpan);
    li.appendChild(deleteBtn);
    categoryList.appendChild(li);
  });
}

async function addCategory(name) {
  const trimmed = name.trim();
  if (!trimmed) return;

  const categories = await loadCategories();
  const newCategory = {
    id: generateId(),
    name: trimmed,
  };

  categories.push(newCategory);
  await saveCategories(categories);
  await renderCategories();
}

function init() {
  const input = getElement("category-input");
  const addBtn = getElement("add-category-btn");

  addBtn.addEventListener("click", () => {
    addCategory(input.value);
    input.value = "";
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      addCategory(input.value);
      input.value = "";
    }
  });

  renderCategories();
}

document.addEventListener("DOMContentLoaded", init);
