arre yarr bc mc tc # 🍔 Recipe Finder — Full Stack Application

An AI-powered Recipe Finder platform that helps users discover popular food recipes from around the world, explore YouTube cooking videos, and order food from nearby restaurants.

## 🚀 Live Links
- **Frontend (Vercel):** [Recipe Finder Client](https://recipe-finder-client-sand.vercel.app/)
- **Backend API (Render):** [Recipe Finder API](https://recipe-finder-api-mxr9.onrender.com)

---

## 🛠️ Tech Stack

**Frontend:**
- React.js (Vite) + TypeScript
- Tailwind CSS + Framer Motion
- Lucide React Icons + Axios

**Backend:**
- Node.js + Express.js
- MongoDB Atlas (Mongoose)
- JWT Authentication + Email OTP
- Google Gemini AI + Nodemailer
- Deployed on Render

---

## ✨ Features
- **Global Discovery:** Explore cuisines from India, Italy, Japan, etc.
- **Smart AI Assistant:** ChefMate AI powered by Google Gemini.
- **YouTube Integration:** Watch cooking tutorials directly.
- **Marketplace:** Order food, manage cart, and checkout.
- **Multi-Role Dashboards:** Admin panel for approvals, Seller dashboard for menu management.

---

## 📁 Project Structure
This is a Full-Stack project divided into two repositories:
1. **Frontend Repo:** [recipe-finder-client](https://github.com/SagarKumarSingh0/recipe-finder-client)
2. **Backend Repo:** [recipe-finder-server](https://github.com/SagarKumarSingh0/recipe-finder-server)

---

## 💻 How to Run Locally

### 1. Backend Setup
```bash
git clone https://github.com/SagarKumarSingh0/recipe-finder-server.git
cd recipe-finder-server
npm install
Create a .env file in the root:

env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
GEMINI_API_KEY=your_gemini_api_key
Start the server:

bash
npx nodemon server.js
2. Frontend Setup
git clone https://github.com/SagarKumarSingh0/recipe-finder-client.git
cd recipe-finder-client
npm install
Create a .env file in the root:

env
VITE_API_URL=http://localhost:5000
Start the frontend:

bash
npm run dev
🤝 Contributing
This project is currently private. If you find it interesting and want to collaborate or request access, please open an issue or contact the owner.

Developed by Sagar Kumar Singh

text

Ab isko apne `README.md` file mein paste kar do. Phir terminal mein `git add .`, `git commit -m "full readme"` aur `git push` kar do. 

GitHub par aapka repo ekdum professional lagega! 🚀
