Category URL Saver

🎯 Project Title

Wishlist Extention

✨ Project Description

The Wishlist Extention is a lightweight and efficient Chrome Extension designed to help users quickly capture and organize web tabs. It provides a non-intrusive popup interface, accessible directly from the browser toolbar, which allows users to save the current tab's URL and title, along with a custom description.

The core feature is the ability to organize saved tabs into user-defined categories. Users can create, rename, and delete categories on the fly, tailoring the organizational structure to their specific workflows (e.g., "Research," "To Read Later," "Shopping Wishlist," "Work Resources"). All saved data, including tabs and categories, is persisted securely using Chrome's local storage API, ensuring a fast and reliable experience.

🚀 Installation and Running Instructions

To use this extension, you need to load it into your Google Chrome browser:

1. Clone the Repository

Clone the project files to your local machine:

git clone [https://github.com/your-username/category-url-saver.git](https://github.com/your-username/category-url-saver.git)
cd category-url-saver


2. Load the Extension in Chrome

Open Google Chrome and navigate to the Extensions management page by typing chrome://extensions in the address bar.

Enable Developer mode using the toggle switch in the top right corner.

Click the Load unpacked button.

Navigate to the directory where you cloned the repository (category-url-saver) and select the folder.

The extension icon will now appear in your browser's toolbar (you may need to click the puzzle piece icon and pin it for easy access).

💡 Usage Instructions

1. Saving a Tab

Navigate to the webpage you wish to save.

Click the Category URL Saver icon in your Chrome toolbar to open the popup.

The URL and title of the current tab will be pre-filled.

Enter a brief description or note for the tab.

Select an existing category from the dropdown, or use the category management tools to create a new one.

Click "Save Tab".

2. Category Management

Adding a Category: Within the extension popup, use the category management section to create new organizational groups (e.g., "Documentation," "Travel Ideas").

Renaming/Removing Categories: The extension provides an interface (likely in a separate category.html page, as indicated by the file structure) to view, edit, or delete existing categories and their associated saved links.

3. Accessing Saved Links

The extension's main popup or a dedicated management page allows you to view saved links, filter them by category, and click directly on the title to open the saved webpage.

🤝 Contribution Guidelines

We welcome contributions! Please follow these guidelines to help us improve the Category URL Saver extension:

Style and Standards

All code should adhere to standard JavaScript, HTML, and CSS best practices.

Keep the extension lean and focused on performance, as it relies on Chrome's APIs and local storage.

Submitting Changes

Fork the repository.

Create a new feature branch:

git checkout -b feature/new-category-sort


Implement your changes and ensure the extension functions correctly after your modifications.

Commit your changes with a clear and descriptive commit message (e.g., feat: Add tab sorting within categories).

Push your branch and open a Pull Request (PR) against the main branch.

Testing

Please test your changes thoroughly in Chrome's Developer mode, especially ensuring data integrity when using the chrome.storage.local API.

📄 License

This project is open-source and released under the ISC License.

The ISC License is functionally equivalent to the BSD 2-Clause and MIT licenses, providing minimal restrictions on use and distribution.

ISC License

Copyright (c) [Year] [Your Name or Company Name]

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
