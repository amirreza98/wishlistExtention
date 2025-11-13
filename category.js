function getElement(id) {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Element with id "${id}" not found`);
  }
  return el;
}

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function getLinksKey(categoryId) {
  return "links_" + categoryId;
}

function loadLinks(categoryId) {
  const key = getLinksKey(categoryId);
  return new Promise((resolve) => {
    chrome.storage.sync.get([key], (result) => {
      const links = result[key] || [];
      resolve(links);
    });
  });
}

function saveLinks(categoryId, links) {
  const key = getLinksKey(categoryId);
  return new Promise((resolve) => {
    chrome.storage.sync.set({ [key]: links }, () => resolve());
  });
}

async function renderLinks(categoryId) {
  const ul = getElement("ul-el");
  ul.innerHTML = "";

  const links = await loadLinks(categoryId);

  links.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "link-item";

    const mainDiv = document.createElement("div");
    mainDiv.className = "link-main";

    const a = document.createElement("a");
    a.href = item.url;
    a.target = "_blank";
    a.textContent = item.url;

    const desc = document.createElement("div");
    desc.className = "link-description";
    desc.textContent = item.description || "";

    mainDiv.appendChild(a);
    if (item.description) {
      mainDiv.appendChild(desc);
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-link-btn";
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", async () => {
      const updated = links.filter((_, i) => i !== index);
      await saveLinks(categoryId, updated);
      renderLinks(categoryId);
    });

    li.appendChild(mainDiv);
    li.appendChild(deleteBtn);
    ul.appendChild(li);
  });
}

async function addUrlFromInputs(categoryId) {
  const urlInput = getElement("input-el");
  const descInput = getElement("des-el");

  const url = urlInput.value.trim();
  const description = descInput.value.trim();

  if (!url) return;

  const links = await loadLinks(categoryId);
  links.push({ url, description });
  await saveLinks(categoryId, links);

  urlInput.value = "";
  descInput.value = "";

  renderLinks(categoryId);
}

function saveCurrentTab(categoryId) {
  chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
    const activeTab = tabs[0];
    if (!activeTab || !activeTab.url) return;

    const url = activeTab.url;
    const descInput = getElement("des-el");
    const description = descInput.value.trim();

    const links = await loadLinks(categoryId);
    links.push({ url, description });
    await saveLinks(categoryId, links);

    descInput.value = "";
    renderLinks(categoryId);
  });
}

function init() {
  const categoryId = getQueryParam("categoryId");
  const categoryName = getQueryParam("name");

  if (!categoryId) {
    alert("No category selected.");
    window.location.href = "popup.html";
    return;
  }

  const title = getElement("category-title");
  title.textContent = categoryName || "Category";

  const backBtn = getElement("back-btn");
  backBtn.addEventListener("click", () => {
    window.location.href = "popup.html";
  });

  const importBtn = getElement("input-btn");
  const tabBtn = getElement("tab-btn");

  importBtn.addEventListener("click", () => addUrlFromInputs(categoryId));
  tabBtn.addEventListener("click", () => saveCurrentTab(categoryId));

  renderLinks(categoryId);
}

document.addEventListener("DOMContentLoaded", init);
