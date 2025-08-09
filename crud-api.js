// 6. Bonus Challenge: CRUD API
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware to parse JSON
app.use(express.json());

const productsFile = path.join(__dirname, 'products.json');

// Helper function to read products from file
function readProducts() {
    return new Promise((resolve, reject) => {
        fs.readFile(productsFile, 'utf-8', (err, data) => {
            if (err) {
                reject(err);
            } else {
                try {
                    resolve(JSON.parse(data));
                } catch (parseErr) {
                    reject(parseErr);
                }
            }
        });
    });
}

// Helper function to write products to file
function writeProducts(products) {
    return new Promise((resolve, reject) => {
        fs.writeFile(productsFile, JSON.stringify(products, null, 2), (err) => {
            if (err) {
                reject(err);
            } else {
                resolve();
            }
        });
    });
}

// GET /products -> Return all products
app.get('/products', async (req, res) => {
    try {
        const products = await readProducts();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Error reading products file' });
    }
});

// GET /products/:id -> Return a specific product by ID
app.get('/products/:id', async (req, res) => {
    try {
        const products = await readProducts();
        const productId = parseInt(req.params.id);
        const product = products.find(p => p.id === productId);

        if (!product) {
            res.status(404).json({ error: 'Product not found' });
        } else {
            res.json(product);
        }
    } catch (error) {
        res.status(500).json({ error: 'Error reading products file' });
    }
});

// POST /products -> Add a new product
app.post('/products', async (req, res) => {
    try {
        const products = await readProducts();
        const newProduct = req.body;

        // Validate required fields
        if (!newProduct.name || !newProduct.price) {
            return res.status(400).json({ error: 'Name and price are required' });
        }

        // Add ID to new product
        newProduct.id = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

        // Add new product to array
        products.push(newProduct);

        // Write back to file
        await writeProducts(products);

        res.status(201).json({ message: 'Product created successfully', product: newProduct });
    } catch (error) {
        res.status(500).json({ error: 'Error creating product' });
    }
});

// PUT /products/:id -> Update an existing product
app.put('/products/:id', async (req, res) => {
    try {
        const products = await readProducts();
        const productId = parseInt(req.params.id);
        const productIndex = products.findIndex(p => p.id === productId);

        if (productIndex === -1) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Update product with new data, keeping the ID
        const updatedProduct = { ...products[productIndex], ...req.body, id: productId };
        products[productIndex] = updatedProduct;

        // Write back to file
        await writeProducts(products);

        res.json({ message: 'Product updated successfully', product: updatedProduct });
    } catch (error) {
        res.status(500).json({ error: 'Error updating product' });
    }
});

// DELETE /products/:id -> Remove a product
app.delete('/products/:id', async (req, res) => {
    try {
        const products = await readProducts();
        const productId = parseInt(req.params.id);
        const productIndex = products.findIndex(p => p.id === productId);

        if (productIndex === -1) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Remove product from array
        const deletedProduct = products.splice(productIndex, 1)[0];

        // Write back to file
        await writeProducts(products);

        res.json({ message: 'Product deleted successfully', product: deletedProduct });
    } catch (error) {
        res.status(500).json({ error: 'Error deleting product' });
    }
});

app.listen(PORT, () => {
    console.log(`CRUD API server running on http://localhost:${PORT}`);
    console.log('Available routes:');
    console.log('GET /products - Get all products');
    console.log('GET /products/:id - Get product by ID');
    console.log('POST /products - Create new product');
    console.log('PUT /products/:id - Update product by ID');
    console.log('DELETE /products/:id - Delete product by ID');
});
