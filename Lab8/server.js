const express = require("express");
const app = express();

app.use(express.json());

//Inmemory storage
let posts = [
  {
    id: 1,
    title: "System Boot",
    content: "Mini-Twitter backend online",
    comments: []
  }
];
let nextId = 2;

//GET /posts 
app.get("/posts", (req, res) => {
  res.status(200).json(posts);
});

//GET /posts/:id 
app.get("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.status(200).json(post);
});

//POST /posts 
app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }

  const newPost = {
    id: nextId++,
    title,
    content,
    comments: []
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

//PUT /posts/:id
app.put("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "Both title and content are required" });
  }

  post.title = title;
  post.content = content;

  res.status(200).json(post);
});

//PATCH /posts/:id 
app.patch("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  if (req.body.title !== undefined) post.title = req.body.title;
  if (req.body.content !== undefined) post.content = req.body.content;

  res.status(200).json(post);
});

//DELETE /posts/:id 
app.delete("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const deletedPost = posts.splice(index, 1)[0];
  res.status(200).json({ message: "Post deleted", post: deletedPost });
});

//POST /posts/:id/comments 
app.post("/posts/:id/comments", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { author, text } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Comment text is required" });
  }

  const newComment = {
    id: post.comments.length + 1,
    author: author || "Anonymous",
    text
  };

  post.comments.push(newComment);
  res.status(201).json(newComment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});