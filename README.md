# Arnav Garg — Developer Portfolio 🧑‍💻

Welcome to the source code of my personal developer portfolio! This portfolio is designed to showcase my projects, skills, experience, and certifications. It features a modern, dark-themed UI with glassmorphism effects, a floating command palette, and an integrated AI assistant powered by Google Gemini.

## ✨ Features

*   **Modern Hero Section**: Cosmic dark theme with aurora effects and a dynamic typewriter.
*   **Physics-Based UI**: Utilizes `matter.js` for an interactive, gravity-enabled layout.
*   **Advanced Command Palette**: Press `Ctrl+K` to search, navigate, or toggle site themes via a floating prompt.
*   **Integrated AI Chatbot ("Ask AG")**: A custom Google Gemini-powered chatbot pre-trained on my personal data (resume, skills, projects) to answer visitor inquiries instantly.
*   **Interactive Expanding Timeline**: Experience and education segments built with a sleek vertical layout.
*   **Dynamic Project Filtering**: Filter projects by Mobile Apps, Web Apps, AI, or Fullstack seamlessly.
*   **Custom Dark/Light Themes**: Accessible single-click toggle with smooth transitions.
*   **Matrix Rain Easter Egg**: Because every developer portfolio needs a Matrix theme toggle! 🟢
*   **Downloadable Resume**: Linked directly to my up-to-date Curriculum Vitae.

## 🚀 Built With

*   **HTML5 & CSS3** (Vanilla CSS for maximum styling control and performance without heavy frameworks)
*   **Vanilla JavaScript (ES6+)** for all functionality and DOM manipulation
*   **[Matter.js](https://brm.io/matter-js/)** for 2D physics engine interactivity
*   **Google Gemini API** for answering intelligent chatbot queries natively
*   **EmailJS** (optional hookup available for the fully working contact form)

## 🛠️ Getting Started Locally

You don't need a heavy build tool to run this portfolio, but a local server is required to view everything perfectly (due to ES6 module/CORS browser policies).

### Prerequisites
Make sure you have [Node.js & npm](https://nodejs.org/) installed.

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ArnavGarg7/My-Portfolio.git
   cd My-Portfolio
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open in Browser:**
   Navigate your browser to `http://localhost:8080`

## 🤖 Chatbot Setup (Optional)
To enable the "Ask AG" chatbot properly for your own local execution, ensure you update the Gemini API Secret Key inside `chatbot.js`.

```javascript
// In chatbot.js
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY';
```

## 📬 Contact
*   **Email:** arnavgargdps@gmail.com
*   **LinkedIn:** [Arnav Garg](https://www.linkedin.com/in/arnavgarg-upes/)
*   **GitHub:** [@ArnavGarg7](https://github.com/ArnavGarg7)
*   **HackerRank:** [arnavgargdps](https://www.hackerrank.com/profile/arnavgargdps)

---
*Designed & built with ☕ and curiosity.*
