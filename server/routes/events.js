const express = require('express');
const router = express.Router();
const db = require('../db/database').getDb();

// Promisify sqlite3 methods
const { promisify } = require('util');
const dbGet = promisify(db.get.bind(db));
const dbAll = promisify(db.all.bind(db));
const dbRun = promisify(db.run.bind(db));

// Get all events
router.get('/', async (req, res) => {
  try {
    const events = await dbAll('SELECT * FROM events');
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create event
router.post('/', async (req, res) => {
  const { title, start, end, allDay = 0, description = '', color = '#3788d8' } = req.body;

  if (!title || !start || !end || new Date(start) >= new Date(end)) {
    return res.status(400).json({ error: 'Invalid event data' });
  }

  try {
    const result = await dbRun(
      'INSERT INTO events (title, start, end, allDay, description, color) VALUES (?, ?, ?, ?, ?, ?)',
      [title, start, end, allDay, description, color]
    );
    const event = await dbGet('SELECT * FROM events WHERE id = ?', result.lastID);
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get event by ID
router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const event = await dbGet('SELECT * FROM events WHERE id = ?', id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update event
router.put('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const { title, start, end, allDay, description, color } = req.body;

  if (!title || !start || !end || new Date(start) >= new Date(end)) {
    return res.status(400).json({ error: 'Invalid event data' });
  }

  try {
    const result = await dbRun(
      'UPDATE events SET title = ?, start = ?, end = ?, allDay = ?, description = ?, color = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [title, start, end, allDay, description, color, id]
    );
    if (result.changes === 0) return res.status(404).json({ error: 'Event not found' });
    res.json({ message: 'Event updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete event
router.delete('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const result = await dbRun('DELETE FROM events WHERE id = ?', id);
    if (result.changes === 0) return res.status(404).json({ error: 'Event not found' });
    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;