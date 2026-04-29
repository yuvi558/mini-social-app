# 🚀 Mini Social Media App

A simple **Node.js + Express + MongoDB + EJS** based mini social media project where users can:

- ✅ Register an account
- ✅ Login securely
- ✅ Create posts
- ✅ Like / Unlike posts
- ✅ Edit only their own posts
- ✅ Logout using JWT authentication

---

## 📌 Features

✨ **User Authentication**
- Register new account
- Login with email & password
- Password hashing using **bcrypt**
- JWT token stored in cookies

✨ **Post Features**
- Create a new post
- Like / Unlike a post
- Edit only your own post
- Protected routes using middleware

✨ **Security**
- Password stored in hashed format
- JWT-based authentication
- Only post owner can edit their post

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Template Engine:** EJS
- **Authentication:** JWT, bcrypt
- **Styling:** Tailwind CSS
- **Middleware:** cookie-parser

---

## 📂 Project Structure

```bash id="1a6p8q"
12DataAssociation/
│
├── models/
│   ├── user.js
│   └── post.js
│
├── public/
│   └── stylesheets/
│       ├── input.css
│       └── output.css
│
├── views/
│   ├── index.ejs
│   ├── login.ejs
│   ├── profile.ejs
│   └── edit.ejs
│
├── app.js
├── package.json
├── package-lock.json
└── README.md

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/your-repo-name.git
2️⃣ Move into the project folder
cd your-repo-name
3️⃣ Install dependencies
npm install
4️⃣ Make sure MongoDB is running

If MongoDB is installed locally, ensure your local MongoDB server is running on:

mongodb://127.0.0.1:27017/miniProject
5️⃣ Start the server
nodemon app.js

or

node app.js
6️⃣ Open in browser
http://localhost:3000
🔐 Authentication Flow
On Register
User data saved in MongoDB
Password hashed with bcrypt
JWT token created and stored in cookies
Redirect to profile page
On Login
Email verified
Password compared using bcrypt.compare()
JWT token created
Redirect to profile page
🧠 Data Association Used

This project uses MongoDB references for associating users and posts.

User Schema
One user can have multiple posts
posts: [{ type: mongoose.Schema.Types.ObjectId, ref: "post" }]
Post Schema
Each post belongs to one user
user: { 
  type: mongoose.Schema.Types.ObjectId,
  ref: "user"
}
❤️ Features in Detail
👤 User
Register account
Login account
Logout account
📝 Post
Create a new post
View your posts on profile page
Like / Unlike posts
Edit only your own posts
🔒 Protected Routes

Routes like /profile, /post, /like/:id, /edit/:id, /update/:id are protected using custom middleware.

📦 Dependencies Used
npm install express mongoose ejs cookie-parser bcrypt jsonwebtoken
npm install -D nodemon
🚧 Future Improvements
🌍 Show all users' posts in a common feed
🗑️ Delete post feature
❤️ Show liked/unliked state visually
👤 User profile picture support
💬 Comments system
📱 Better responsive UI
🌐 Deploy online (Render / Railway / Vercel frontend)
🧑‍💻 Author

Yuvraj Singh

💻 Built with passion while learning backend development
🚀 Project based on Node.js, Express, MongoDB, EJS
⭐ Support

If you like this project:

🌟 Star the repository
🍴 Fork it
🛠️ Improve it
📩 Share feedback
📜 License

This project is for learning and educational purposes.

🎉 Thank You for Visiting!

If you found this project helpful, don't forget to star ⭐ the repo 😄
