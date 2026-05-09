const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken, isAdmin } = require('../middleware/auth');

// Get all published posts
router.get('/', async (req, res) => {
  try {
    const postsSnapshot = await db.collection('posts')
      .where('status', '==', 'published')
      .orderBy('publishDate', 'desc')
      .get();
      
    const posts = [];
    postsSnapshot.forEach(doc => posts.push({ id: doc.id, ...doc.data() }));
    
    res.status(200).json(posts);
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get a single post
router.get('/:id', async (req, res) => {
  try {
    const postDoc = await db.collection('posts').doc(req.params.id).get();
    if (!postDoc.exists) return res.status(404).json({ error: 'Post not found' });
    
    // Increment views
    await postDoc.ref.update({ views: (postDoc.data().views || 0) + 1 });
    
    res.status(200).json({ id: postDoc.id, ...postDoc.data() });
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
