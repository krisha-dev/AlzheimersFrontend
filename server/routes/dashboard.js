const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const pool = require('../db');

// @route   GET api/dashboard/user
// @desc    Get logged-in user's profile data (including admin status)
// @access  Private
router.get('/user', authMiddleware, async (req, res) => {
    try {
        const userData = await pool.query(
            'SELECT user_id, first_name, last_name, email, is_admin FROM users WHERE user_id = $1',
            [req.user.id]
        );
        if (userData.rows.length > 0) {
            res.json(userData.rows[0]);
        } else {
            res.status(404).json({ msg: 'User not found' });
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/dashboard/submissions
// @desc    Get logged-in user's past submissions
// @access  Private
router.get('/submissions', authMiddleware, async (req, res) => {
    try {
        const submissions = await pool.query(
            'SELECT submission_id, submitted_at, is_scored, score FROM sage_submissions WHERE user_id = $1 ORDER BY submitted_at DESC',
            [req.user.id]
        );
        res.json(submissions.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


module.exports = router;

