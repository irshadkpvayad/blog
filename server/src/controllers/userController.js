const { db } = require('../config/firebase');

// Synchronize user from Firebase Auth to Firestore
const syncUser = async (req, res) => {
  try {
    const { uid, email, name, picture } = req.user;
    
    // Check if user exists
    const userRef = db.collection('users').doc(uid);
    const doc = await userRef.get();

    if (!doc.exists) {
      // Determine role based on email
      const role = email === 'geektyle8@gmail.com' ? 'admin' : 'user';
      
      const newUser = {
        uid,
        email,
        name: name || email.split('@')[0],
        profilePicture: picture || '',
        bio: '',
        joinedDate: new Date().toISOString(),
        role,
        totalPosts: 0,
        totalComments: 0,
        rating: 0,
        followers: 0,
        following: 0,
      };

      await userRef.set(newUser);
      return res.status(201).json(newUser);
    } else {
      // Return existing user
      return res.status(200).json(doc.data());
    }
  } catch (error) {
    console.error('Error syncing user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const userDoc = await db.collection('users').doc(id).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.status(200).json(userDoc.data());
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { bio, name, profilePicture } = req.body;
    const uid = req.user.uid;

    const updateData = {};
    if (bio !== undefined) updateData.bio = bio;
    if (name !== undefined) updateData.name = name;
    if (profilePicture !== undefined) updateData.profilePicture = profilePicture;

    await db.collection('users').doc(uid).update(updateData);
    
    const updatedDoc = await db.collection('users').doc(uid).get();
    res.status(200).json(updatedDoc.data());
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { syncUser, getProfile, updateProfile };
