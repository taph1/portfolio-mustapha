# Portfolio - Mustapha Jarjue

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## 🚀 Features

- ✨ Modern and responsive design
- 🌍 Multilingual support (English, Spanish, French)
- 🌙 Dark mode toggle
- 📱 Mobile-friendly
- 🗂️ Project showcase stored in the code, no database needed
- 📧 Contact form with Formspree integration
- 📄 Downloadable CV
- ⚡ Fast loading with Vite

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **i18n:** react-i18next
- **Forms:** Formspree

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/taph1/portfolio-mustapha.git

# Navigate to project directory
cd portfolio-mustapha

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🔧 Environment Variables

Optional. Without it, the contact form opens the visitor's email app. Create a `.env` file in the root directory:

```env
VITE_FORMSPREE_ENDPOINT=your_formspree_endpoint
```

## 📝 Usage

### Adding New Skills

Edit the `skillsList` array in:
- `src/styles/locales/en.json`
- `src/styles/locales/es.json`
- `src/styles/locales/fr.json`

### Adding New Projects

1. Open `src/data/projects.js` and copy one of the blocks
2. Change the title, links and the three descriptions (es, en, fr)
3. Put a picture in `public/projects/`

### Updating CV

Replace `public/cv.pdf` (Spanish) and `public/cv-en.pdf` (English and French visitors).

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and import your GitHub repository
3. Add environment variables in Vercel:
   - `VITE_FORMSPREE_ENDPOINT` (optional)
4. Deploy! Vercel will automatically redeploy on every push to GitHub

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 👤 Author

**Mustapha Jarjue**
- Portfolio: [Live Site](https://portfolio-mustapha-gold.vercel.app)
- GitHub: [@taph1](https://github.com/taph1)
- Email: actionsatis@gmail.com

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)

