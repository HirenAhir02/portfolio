# Hiren Hadiya - Portfolio

A modern, high-end personal portfolio website built with React.js and cutting-edge web technologies.

![Portfolio Preview](./src/assets/preview.png)

## 🚀 Tech Stack

- **React.js** (Vite) - Fast, modern React development
- **GSAP** - Advanced animations with ScrollTrigger
- **Three.js** - 3D graphics and interactive elements
- **Locomotive Scroll** - Smooth scrolling experience
- **Swiper.js** - Touch-friendly sliders and carousels
- **Tailwind CSS** - Utility-first styling
- **React Icons** - Beautiful icon library

## ✨ Features

- 🎨 Modern, premium design inspired by Apple/Awwwards style
- 🌟 3D interactive hero section with Three.js particles
- 🖱️ Custom animated cursor
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Smooth scrolling with Locomotive Scroll
- 🎬 GSAP animations with ScrollTrigger
- 🎡 Swiper-based project carousel
- 🌙 Dark theme with accent colors

## 📁 Project Structure

```
frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   ├── index.js
│   │   ├── profile.jpg        # Your profile photo
│   │   └── tech-banner.png    # Tech stack banner
│   ├── components/
│   │   ├── index.js
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Scene3D.jsx
│   │   └── Skills.jsx
│   ├── hooks/
│   │   ├── index.js
│   │   ├── useGSAP.js
│   │   └── useIntersectionObserver.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── vite.config.js
```

## 🛠️ Installation

1. **Navigate to the frontend folder:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## 📸 Adding Your Images

### Profile Photo
Replace `src/assets/profile.jpg` with your actual photo:
- Recommended size: 400x400px (square)
- Format: JPG, PNG, or WebP

### Tech Banner
Replace `src/assets/tech-banner.png` with your tech stack banner:
- Recommended size: 1200x200px
- Format: PNG or WebP

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  primary: '#0a0a0a',      // Background
  secondary: '#1a1a2e',    // Section background
  accent: '#f7df1e',       // JavaScript yellow
  'accent-blue': '#61dafb', // React blue
  'accent-green': '#68a063' // Node.js green
}
```

### Content
- **About Section:** Edit `src/components/About.jsx`
- **Skills:** Edit `src/components/Skills.jsx`
- **Projects:** Edit `src/components/Projects.jsx`
- **Experience:** Edit `src/components/Experience.jsx`
- **Contact:** Edit `src/components/Contact.jsx`

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder, ready for deployment.

## 🌐 Deployment

Deploy the `dist` folder to any static hosting:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

## 📄 License

MIT License - Feel free to use this template for your own portfolio!

## 👨‍💻 Author

**Hiren Hadiya**
- Email: hirenhadiya187@gmail.com
- GitHub: [@HirenAhir02](https://github.com/HirenAhir02)
- LinkedIn: [Hiren Hadiya](https://linkedin.com/in/hiren-hadiya)

---

Made with ❤️ using React & Tailwind CSS
