const User = require('../models/User');

exports.register = async (req, res) => {
  try {
    console.log('Register endpoint hit');
    console.log('Request body:', req.body);
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'Email already registered' });
    const user = new User({ name, email, password, role });
    await user.save();
    console.log('User saved:', user._id);
    res.status(201).json({ message: 'Registration successful', userId: user._id });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    // require role to match
    if (role && user.role && role.toLowerCase() !== user.role.toLowerCase()) {
      return res.status(403).json({ message: 'Role mismatch' });
    }
    res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
