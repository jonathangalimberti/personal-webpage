# Personal Webpage

A responsive personal portfolio website built to showcase my profile, development projects, technical skills, and certifications.

## Overview

This portfolio presents my journey into software development through a clean, modern interface. It brings together my professional background, selected projects, certifications, and contact information in one place.

The website is built with HTML, CSS, and Vanilla JavaScript, using Bootstrap for responsive layout components.

## Features

- **Personal Introduction:** Overview of my background and professional goals.
- **Projects Showcase:** Visual gallery of selected development projects.
- **Interactive Project Previews:** Open project previews in a reusable modal on supported screen sizes.
- **Certifications Gallery:** Dynamically generated certificate cards using data from a JSON file.
- **Search and Filtering:** Search certificates by name and filter them by category.
- **Certificate Previews:** View certificates in an interactive modal.
- **CV Download:** Download my resume directly from the website.
- **Contact Links:** Direct access to GitHub, LinkedIn, and email.
- **Responsive Design:** Adapted layouts for desktop, tablet, and mobile devices.
- **Keyboard Interaction:** Support for keyboard navigation and activation of interactive cards.

## Technologies

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Bootstrap 5.3.8
- Fetch API
- JSON

## Project Structure

```text
personal-webpage/
│
├── public/
│   └── img/
│
├── src/
│   ├── data/
│   │   ├── certificates/
│   │   ├── CV/
│   │   ├── gif/
│   │   └── certificates.json
│   │
│   └── styles/
│       └── style.css
│
├── index.html
├── index.js
├── package-lock.json
├── package.json
└── Readme.md
```

## Getting Started

### Prerequisites

- A modern web browser.
- Visual Studio Code (recommended).
- Live Server extension or another local development server.

### Run Locally

1. Clone the repository:

```bash
git clone https://github.com/jonathangalimberti/personal-webpage.git
```

2. Open the project folder in Visual Studio Code.

3. Start the application using Live Server.

4. Open the local URL provided by the extension.

**Note:** A local development server is recommended because the application uses the Fetch API to retrieve certification data from a JSON file.

## What I Learned

Through this project, I strengthened my understanding of:

- Building semantic and accessible HTML structures.
- Creating responsive layouts with CSS and Bootstrap.
- Organizing CSS with reusable components and custom properties.
- Manipulating the DOM with Vanilla JavaScript.
- Handling asynchronous operations with the Fetch API.
- Retrieving and processing JSON data.
- Dynamically rendering content.
- Implementing combined search and filtering functionality.
- Managing events through event delegation.
- Improving keyboard accessibility and user interaction.
- Structuring and maintaining a front-end project.

## Author

**Jonathan Galimberti**

- GitHub: [@jonathangalimberti](https://github.com/jonathangalimberti)
- LinkedIn: [Jonathan Galimberti](https://www.linkedin.com/in/jonathan-galimberti-developer)

---

_Built with curiosity, continuous learning, and a passion for web development._
