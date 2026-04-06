const express = require('express');
const { marked } = require('marked');
const router = express.Router();

// In-memory data store (replace with a database in production)
let posts = [
  {
    id: 1,
    title: 'Welcome to the Blog!',
    content: 'This is the first post on our new **Next.js** and **Express** powered blog. You can write content in `markdown`!\n\n## Features\n- Markdown Support\n- Categories\n- Comments',
    author: 'Admin',
    authorId: 1,
    category: 'Technology',
    createdAt: new Date('2023-10-26T10:00:00Z'),
  },
  {
    id: 2,
    title: 'Understanding REST APIs',
    content: 'A REST API (also known as RESTful API) is an application programming interface (API or web API) that conforms to the constraints of REST architectural style and allows for interaction with RESTful web services. REST stands for representational state transfer.',
    author: 'Jane Doe',
    authorId: 2,
    category: 'Web Development',
    createdAt: new Date('2023-10-27T14:30:00Z'),
  },
];

// GET all posts
router.get('/', (req, res) => {
  const sortedPosts = [...posts].sort((a, b) => b.createdAt - a.createdAt);
  res.json(sortedPosts);
});

// GET a single post by ID
router.get('/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) {
    return res.status(404).json({ message: 'Post not found' });
  }
  // Parse markdown to HTML before sending
  const postWithHtml = {
    ...post,
    htmlContent: marked(post.content)
  };
  res.json(postWithHtml);
});

// POST a new post
router.post('/', (req, res) => {
  const { title, content, category } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }

  const newPost = {
    id: posts.length + 1,
    title,
    content,
    author: 'Guest User', // Simplified for this example
    authorId: 0,
    category: category || 'General',
    createdAt: new Date(),
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

module.exports = router;
