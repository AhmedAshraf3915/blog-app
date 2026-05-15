import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Helper function to read db.json
const readDb = () => {
	try {
		const data = fs.readFileSync("./db.json", "utf8");
		return JSON.parse(data);
	} catch (error) {
		console.error("Error reading db.json:", error);
		return { posts: [], users: [] };
	}
};

// Helper function to write db.json
const writeDb = (data) => {
	try {
		fs.writeFileSync("./db.json", JSON.stringify(data, null, 2));
	} catch (error) {
		console.error("Error writing db.json:", error);
	}
};

// GET all posts
app.get("/posts", (req, res) => {
	const db = readDb();
	res.json(db.posts || []);
});

// GET single post
app.get("/posts/:id", (req, res) => {
	const db = readDb();
	const post = db.posts.find((p) => p.id === parseInt(req.params.id));
	if (!post) {
		return res.status(404).json({ message: "Post not found" });
	}
	res.json(post);
});

// POST create post
app.post("/posts", (req, res) => {
	const db = readDb();
	const newPost = {
		id: Math.max(...db.posts.map((p) => p.id), 0) + 1,
		...req.body,
	};
	db.posts.unshift(newPost);
	writeDb(db);
	res.status(201).json(newPost);
});

// PUT update post
app.put("/posts/:id", (req, res) => {
	const db = readDb();
	const postIndex = db.posts.findIndex((p) => p.id === parseInt(req.params.id));
	if (postIndex === -1) {
		return res.status(404).json({ message: "Post not found" });
	}
	db.posts[postIndex] = { ...db.posts[postIndex], ...req.body };
	writeDb(db);
	res.json(db.posts[postIndex]);
});

// DELETE post
app.delete("/posts/:id", (req, res) => {
	const db = readDb();
	db.posts = db.posts.filter((p) => p.id !== parseInt(req.params.id));
	writeDb(db);
	res.json({ message: "Post deleted" });
});

// POST login
app.post("/login", (req, res) => {
	const db = readDb();
	const { email, password } = req.body;

	const user = db.users.find(
		(u) => u.email === email && u.password === password
	);

	if (!user) {
		return res.status(401).json({ message: "Invalid email or password" });
	}

	res.json({
		accessToken: "fake-jwt-token",
		user: {
			id: user.id,
			name: user.name,
			email: user.email,
		},
	});
});

// POST register
app.post("/register", (req, res) => {
	const db = readDb();
	const { name, email, password } = req.body;

	// Check if user already exists
	if (db.users.find((u) => u.email === email)) {
		return res.status(400).json({ message: "User already exists" });
	}

	const newUser = {
		id: Math.max(...db.users.map((u) => u.id), 0) + 1,
		name,
		email,
		password,
	};

	db.users.push(newUser);
	writeDb(db);

	res.status(201).json({
		accessToken: "fake-jwt-token",
		user: {
			id: newUser.id,
			name: newUser.name,
			email: newUser.email,
		},
	});
});

app.listen(PORT, () => {
	console.log(`✅ Server running on http://localhost:${PORT}`);
});
