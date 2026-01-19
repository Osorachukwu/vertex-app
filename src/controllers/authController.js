// Controller for auth endpoints (register & login)
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Create JWT token helper
const createToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { fullname, username, email, password, repeatPassword } = req.body;

    // Basic validation
    if (!fullname || !username || !email || !password || !repeatPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (password !== repeatPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    // Check unique email and username
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      if (exists.email === email) return res.status(400).json({ message: 'Email already in use' });
      return res.status(400).json({ message: 'Username already in use' });
    }

    // Create user (password will be hashed in the pre-save hook)
    const user = new User({ fullname, username, email, password });
    await user.save();

    // Optionally, return a token on registration
    const token = createToken(user._id);

    res.status(201).json({
      message: 'User registered successfully',
      user: { id: user._id, fullname: user.fullname, username: user.username, email: user.email },
      token
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = createToken(user._id);

    res.json({
      message: 'Authentication successful',
      user: { id: user._id, fullname: user.fullname, username: user.username, email: user.email },
      token
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};