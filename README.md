# 🍔 Recipe Finder – Full Stack Application

An AI-powered Recipe Finder platform that helps users discover popular food recipes from around the world, explore YouTube cooking tutorials, and order food from nearby restaurants.

## 🚀 Live Demo

- **Frontend (Vercel):** [Recipe Finder Client](https://recipe-finder-client-sand.vercel.app/)
- **Backend API (Render):** [Recipe Finder API](https://recipe-finder-api-mxr9.onrender.com)

## 🛠️ Tech Stack

### Frontend
- React.js (Vite) + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React Icons
- Axios

### Backend
- Node.js
- Express.js
- MongoDB Atlas + Mongoose
- JWT Authentication
- Email OTP Verification
- Google Gemini AI
- Nodemailer

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## ✨ Key Features

- 🌍 **Global Food Discovery:** Explore popular cuisines and recipes from different countries, including India, Italy, Japan, and more.
- 🤖 **AI-Powered ChefMate:** Get intelligent food recommendations and cooking assistance using Google Gemini AI.
- 🎥 **YouTube Integration:** Explore and watch cooking tutorials directly from the platform.
- 🛒 **Food Marketplace:** Browse food items, manage your shopping cart, and proceed to checkout.
- 🔐 **Secure Authentication:** User registration, login, JWT authentication, and email OTP verification.
- 👨‍🍳 **Seller Dashboard:** Manage food items and restaurant menus.
- 🛡️ **Admin Dashboard:** Manage platform activities and seller approvals.
- 📱 **Responsive Design:** Enjoy a smooth experience across desktop, tablet, and mobile devices.

## 📁 Project Structure

This is a full-stack application maintained in two separate repositories.

| Component | Repository |
|---|---|
| Frontend | [recipe-finder-client](https://github.com/SagarKumarSingh0/recipe-finder-client) |
| Backend | [recipe-finder-server](https://github.com/SagarKumarSingh0/recipe-finder-server) |

## 💻 Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Backend Repository

```bash
git clone https://github.com/SagarKumarSingh0/recipe-finder-server.git

cd recipe-finder-server

npm install
```

### 2. Configure Backend Environment Variables

Create a `.env` file in the backend root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Start the Backend Server

```bash
node server.js
```

The backend server will run at:

`http://localhost:5000`

### 4. Clone the Frontend Repository

Open another terminal and run:

```bash
git clone https://github.com/SagarKumarSingh0/recipe-finder-client.git

cd recipe-finder-client

npm install
```

### 5. Configure Frontend Environment Variables

Create a `.env` file in the frontend root directory.

```env
VITE_API_URL=http://localhost:5000
```

### 6. Start the Frontend Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## 🔒 Environment Variables & Security

- Never upload your `.env` files to GitHub.
- Keep API keys, database credentials, and JWT secrets private.
- Add `.env` to your `.gitignore` file.
- Use environment variables for production deployment.

## 🤝 Contributing

Contributions, suggestions, and feedback are always welcome.

If you are interested in collaborating on this project, feel free to contact the project owner.

## 👨‍💻 Developer

**Sagar Kumar Singh**

Computer Science Graduate | Full Stack Developer

---

⭐ If you find this project interesting, consider giving it a star on GitHub!

**Built with ❤️ by Sagar Kumar Singh**
