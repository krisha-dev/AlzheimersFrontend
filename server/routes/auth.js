const express = require('express');
const router = express.Router();
const pool = require('../db'); // Import the centralized pool
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTRATION ROUTE
router.post('/register', async (req, res) => {
  const { firstName, lastName, email, password, dateOfBirth } = req.body;

  try {
    // 1. Check if user already exists
    const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    // 2. Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Insert the new user into the database
    const newUser = await pool.query(
      'INSERT INTO users (first_name, last_name, email, password, date_of_birth) VALUES ($1, $2, $3, $4, $5) RETURNING user_id, email',
      [firstName, lastName, email, hashedPassword, dateOfBirth]
    );

    res.status(201).json({ message: 'User registered successfully!', user: newUser.rows[0] });
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

// LOGIN ROUTE
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Check if user exists
    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (user.rows.length === 0) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    // 2. Compare the provided password with the stored hashed password
    const isMatch = await bcrypt.compare(password, user.rows[0].password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    // 3. Create the JWT payload
    const payload = {
      user: {
        id: user.rows[0].user_id,
      },
    };

    // 4. Sign the token using the secret from the .env file
    jwt.sign(
      payload,
      process.env.JWT_SECRET, // Securely use the secret from environment variables
      { expiresIn: '1h' },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
