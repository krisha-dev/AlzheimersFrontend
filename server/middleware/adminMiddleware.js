const pool = require('../db');

    module.exports = async function(req, res, next) {
      try {
        // req.user.id is available from the preceding authMiddleware
        const user = await pool.query('SELECT is_admin FROM users WHERE user_id = $1', [req.user.id]);

        if (user.rows.length === 0 || !user.rows[0].is_admin) {
          return res.status(403).json({ msg: 'Access denied. Not an admin.' });
        }

        next(); // User is an admin, proceed to the route
      } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
      }
    };