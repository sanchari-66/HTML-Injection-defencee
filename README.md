# HTML Injection Defence Demo

## Introduction
This project demonstrates a simple web application that is **protected against HTML injection attacks**. HTML injection is a type of security vulnerability where an attacker injects malicious HTML or JavaScript code into web pages, potentially compromising user data or application integrity.  

The goal of this project is to **showcase how user input can be sanitized and safely displayed** in a web application to prevent such attacks.

---

## How HTML Injection Defence Works
The project uses **input sanitization and validation techniques** to prevent malicious content from being executed. Key strategies include:

- **Escaping HTML characters:** Converts `<`, `>`, `&`, `"` and `'` into safe entities before rendering user input.
- **Filtering unsafe tags and scripts:** Strips potentially harmful tags or attributes from user-submitted data.
- **Server-side validation:** Ensures that only safe content is processed and stored by the backend.

By implementing these measures, the application ensures that **any user-submitted content cannot break the web page or execute scripts**, effectively defending against HTML injection attacks.

---

## What This Project Does
- Provides a **demo feed page** where posts can be displayed.
- Allows users to **submit posts safely** (sanitized against HTML injection).
- Stores post content in a backend (currently simulated; full registration/login not implemented).
- Displays sanitized user input on the front-end to prevent malicious code execution.

> ⚠️ **Note:** User registration and login functionalities are not fully implemented yet. Attempting to log in currently results in server errors.

---

## Project Structure

```
html-injection-demo/
│
├── backend/ # Backend server files
│ ├── server.js # Express server setup
│ ├── db.js # Database connection (MongoDB/XAMPP optional)
│ ├── models/ # Database models
│ │ ├── User.js
│ │ ├── Post.js
│ │ └── Reply.js
│
├── index.html # Feed page
├── post.html # Page to create a new post
├── style.css # Stylesheet for the frontend
├── script.js # Frontend JavaScript for handling posts
├── package.json # Node.js project dependencies
├── package-lock.json
└── README.md # Project documentation

```
---

## How to Run
1. Clone the repository:
   ```bash
   git clone https://github.com/sanchari-66/HTML-Injection-defencee.git




   Install dependencies:

bash
Copy
Edit
npm install
Start the backend server:

bash
Copy
Edit
node backend/server.js
Open index.html in a browser to see the demo feed page.

Conclusion
This project demonstrates a simple but effective way to protect a web application against HTML injection attacks.
While the registration and login features are still under development, the core focus is on safe handling of 
user-submitted content to prevent security vulnerabilities.
