# 🧑‍💻 HNG Internship — Stage 0 Frontend Task

This project is my submission for the **HNG Internship Stage 0 Frontend Task**.  
The goal was to build a small, **accessible, responsive Profile Card component** using **semantic HTML**, **modern CSS**, and **vanilla JavaScript** — no frameworks, no libraries, just pure frontend skills 💪🔥.

---

## 🚀 Live Demo
**Live URL:** (https://hng-profile-card-fawn.vercel.app/)

**GitHub Repo:** (https://github.com/Stephan-Thomas/hng-profile-card)

---

## 🧠 Task Requirements

The card includes the following required elements, each tagged with the proper `data-testid` for automated testing:

| Element | Data Test ID | Description |
|----------|---------------|-------------|
| Profile card container | `test-profile-card` | The main wrapper for the profile |
| User name | `test-user-name` | Displays the user’s name |
| Bio | `test-user-bio` | A short biography |
| Current time (milliseconds) | `test-user-time` | Shows `Date.now()` in milliseconds |
| Avatar image | `test-user-avatar` | Displays the user’s photo |
| Social links | `test-user-social-links` | Contains social media links |
| Hobbies | `test-user-hobbies` | List of hobbies |
| Dislikes | `test-user-dislikes` | List of dislikes |

---

## 🧩 Features

- ✅ **Semantic HTML** (using `<article>`, `<figure>`, `<nav>`, `<section>`, etc.)
- ✅ **Responsive Layout** — mobile-first design that adapts to tablets & desktops
- ✅ **Accessible** — keyboard focusable links, alt text for images
- ✅ **Dynamic Time** — updates the timestamp using `Date.now()`
- ✅ **Clean Design** — simple modern UI built with Flexbox
- ✅ **Hosted** — deployed live via Netlify / GitHub Pages

---

## 🛠️ Technologies Used

- **HTML5** — semantic structure  
- **CSS3** — responsive styling with Flexbox  
- **JavaScript (Vanilla)** — handles the timestamp logic  

---

## ⚙️ How to Run Locally

Follow the steps below to test or edit this project on your local machine 👇  

1. **Clone this repository**
   ```bash
   git clone https://github.com/YourUsername/hng-stage0-profile-card.git
Navigate into the project folder

bash
Copy code
cd hng-stage0-profile-card
Open index.html in your browser
You can double-click it or run a simple server:

bash
Copy code
# Python 3 users
python3 -m http.server 5500
Then visit http://localhost:5500 in your browser.

OR
1. Download the live server extension on vscode.
2. Open the html file, right click on an open space and click "open with live server".
3. Then open your browser and an new tab should open automatically with the html file.

🧪 Testing
All testable elements are identified using the required data-testid attributes.
You can verify the presence of each using browser dev tools or automated testing frameworks.

🖼️ Project Structure
pgsql
📁 hng-stage0-profile-card
├── index.html
├── styles.css
├── script.js
└── README.md
👨‍🎨 Author
Name: Stephan Thomas
Role: Frontend Developer
Twitter: @XavierTomas001
GitHub: Stephan-Thomas

📜 License
This project is open-source and free to use for educational purposes.
Made with ❤️ for the HNG Internship 2025.
