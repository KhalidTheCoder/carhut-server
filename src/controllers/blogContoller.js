const { blogsCollection } = require("../config/db");

// GET all blogs
async function getBlogs(req, res) {
  try {
    const blogs = await blogsCollection.find().toArray();
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching blogs", error: err });
  }
}

// POST new blog
async function createBlog(req, res) {
  try {
    const result = await blogCollection.insertOne(req.body);
    res.json({ insertedId: result.insertedId });
  } catch (err) {
    res.status(500).json({ message: "Error saving blog", error: err });
  }
}

module.exports = { getBlogs, createBlog };
