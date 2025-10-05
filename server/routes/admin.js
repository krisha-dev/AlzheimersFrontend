    const express = require('express');
    const router = express.Router();
    const authMiddleware = require('../middleware/authMiddleware');
    const adminMiddleware = require('../middleware/adminMiddleware');
    const pool = require('../db');

    // @route   GET api/admin/submissions
    // @desc    Get all user submissions for review
    // @access  Private (Admin Only)
    router.get('/submissions', [authMiddleware, adminMiddleware], async (req, res) => {
        try {
            const submissions = await pool.query(
                `SELECT s.submission_id, s.submitted_at, s.answers, s.score, s.is_scored,
                        u.user_id, u.first_name, u.last_name, u.email
                 FROM sage_submissions s
                 JOIN users u ON s.user_id = u.user_id
                 ORDER BY s.submitted_at DESC`
            );
            res.json(submissions.rows);
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
    });

    // @route   POST api/admin/score
    // @desc    Update a submission with a score and notes
    // @access  Private (Admin Only)
    router.post('/score', [authMiddleware, adminMiddleware], async (req, res) => {
        const { submission_id, score, admin_notes } = req.body;

        try {
            const updatedSubmission = await pool.query(
                `UPDATE sage_submissions
                 SET score = $1, admin_notes = $2, is_scored = TRUE
                 WHERE submission_id = $3
                 RETURNING *`,
                [score, admin_notes, submission_id]
            );

            if (updatedSubmission.rows.length === 0) {
                return res.status(404).json({ msg: 'Submission not found.' });
            }

            res.json(updatedSubmission.rows[0]);
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
    });

    module.exports = router;
    
