const express = require('express');
const app = express();
const userModel = require("./models/user");
const postModel = require("./models/post");
const cookieParser = require('cookie-parser');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Home / Register Page
app.get('/', (req, res) => {
    res.render("index");
});

// Login Page
app.get('/login', (req, res) => {
    res.render("login");
});

// Profile Page
app.get('/profile', isLoggedIn, async (req, res) => {
    let user = await userModel.findOne({ email: req.user.email }).populate("posts");

    if (!user) {
        return res.redirect("/login");
    }

    res.render("profile", { user, loggedInUserId: req.user.userid });
});

// Register User
app.post('/register', async (req, res) => {
    let { email, password, username, name, age } = req.body;

    let user = await userModel.findOne({ email });
    if (user) return res.status(500).send("User Already Registered");

    bcrypt.genSalt(10, (err, salt) => {
        if (err) return res.send(err.message);

        bcrypt.hash(password, salt, async (err, hash) => {
            if (err) return res.send(err.message);

            let user = await userModel.create({
                username,
                email,
                age,
                name,
                password: hash
            });

            let token = jwt.sign({ email: email, userid: user._id }, "shhhh");
            res.cookie("token", token);
            res.redirect("/profile");
        });
    });
});

// Login User
app.post('/login', async (req, res) => {
    let { email, password } = req.body;

    let user = await userModel.findOne({ email });
    if (!user) return res.status(500).send("Something went wrong");

    bcrypt.compare(password, user.password, function (err, result) {
        if (err) return res.send(err.message);

        if (result) {
            let token = jwt.sign({ email: email, userid: user._id }, "shhhh");
            res.cookie("token", token);
            res.redirect("/profile");
        } else {
            res.redirect('/login');
        }
    });
});

// Create Post
app.post('/post', isLoggedIn, async (req, res) => {
    let user = await userModel.findOne({ email: req.user.email });

    if (!user) return res.redirect("/login");

    let post = await postModel.create({
        user: user._id,
        content: req.body.content
    });

    user.posts.push(post._id);
    await user.save();

    res.redirect("/profile");
});

// Like / Unlike Post
app.get('/like/:id', isLoggedIn, async (req, res) => {
    let post = await postModel.findById(req.params.id);

    if (!post) return res.redirect("/profile");

    let userId = req.user.userid;

    let isLiked = post.likes.some((id) => id.toString() === userId);

    if (isLiked) {
        post.likes = post.likes.filter((id) => id.toString() !== userId);
    } else {
        post.likes.push(userId);
    }

    await post.save();
    res.redirect("/profile");
});

// Edit Post Page (Only Owner)
app.get('/edit/:id', isLoggedIn, async (req, res) => {
    let post = await postModel.findById(req.params.id);

    if (!post) return res.redirect("/profile");

    if (post.user.toString() !== req.user.userid) {
        return res.send("You are not allowed to edit this post");
    }

    res.render("edit", { post });
});

// Update Post (Only Owner)
app.post('/update/:id', isLoggedIn, async (req, res) => {
    let post = await postModel.findById(req.params.id);

    if (!post) return res.redirect("/profile");

    if (post.user.toString() !== req.user.userid) {
        return res.send("You are not allowed to update this post");
    }

    post.content = req.body.content;
    await post.save();

    res.redirect("/profile");
});

// Logout
app.get('/logout', (req, res) => {
    res.cookie("token", "");
    res.redirect("/login");
});

// Auth Middleware
function isLoggedIn(req, res, next) {
    if (!req.cookies.token) {
        return res.redirect("/login");
    }

    try {
        let data = jwt.verify(req.cookies.token, "shhhh");
        req.user = data;
        next();
    } catch (err) {
        return res.redirect("/login");
    }
}

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});