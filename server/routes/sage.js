const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const pool = require('../db'); // Import the centralized pool

// @route   GET api/sage/questions
// @desc    Get 15 random SAGE questions
// @access  Private
router.get('/questions', authMiddleware, async (req, res) => {
    try {
        // This query now uses 'ORDER BY RANDOM()' to shuffle the questions
        // and 'LIMIT 15' to select only the first 15 from the shuffled list.
        const questions = await pool.query('SELECT * FROM sage_questions ORDER BY RANDOM() LIMIT 15');
        res.json(questions.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/sage/submit
// @desc    Submit answers for the SAGE test
// @access  Private
router.post('/submit', authMiddleware, async (req, res) => {
    const { answers } = req.body;
    const userId = req.user.id;

    try {
        if (!answers || Object.keys(answers).length === 0) {
            return res.status(400).json({ msg: 'Answers are required.' });
        }

        await pool.query(
            'INSERT INTO sage_submissions (user_id, answers) VALUES ($1, $2)',
            [userId, answers]
        );

        res.status(201).json({ msg: 'Test submitted successfully!' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;

