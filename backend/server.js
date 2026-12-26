const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { pool, initDB } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// GET all products (supports optional ?search= query)
app.get('/api/products', async (req, res) => {
  try {
    const search = (req.query.search || '').trim();

    let sql = 'SELECT * FROM products';
    let params = [];

    if (search) {
      const escapedSearch = search.replace(/[%_\\]/g, '\\$&');
      const pattern = `%${escapedSearch}%`;

      // Matches your actual table columns: name and description
      sql += ' WHERE name LIKE ? OR description LIKE ?';
      params = [pattern, pattern];
    }

    sql += ' ORDER BY id DESC LIMIT 100';

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// POST create a product
app.post('/api/products', async (req, res) => {
  try {
    const { name, description, price, image } = req.body;
    if (!name || !description || price === undefined || price === '') {
      return res.status(400).json({ error: 'Name, description, and price are required' });
    }

    const [result] = await pool.query(
      'INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)',
      [name.trim(), description.trim(), Number(price), (image || '').trim()]
    );

    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('Error creating product:', err);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// PUT update a product
app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, image } = req.body;
    if (!name || !description || price === undefined || price === '') {
      return res.status(400).json({ error: 'Name, description, and price are required' });
    }

    const [result] = await pool.query(
      'UPDATE products SET name = ?, description = ?, price = ?, image = ? WHERE id = ?',
      [name.trim(), description.trim(), Number(price), (image || '').trim(), id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// DELETE a product
app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

initDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });
