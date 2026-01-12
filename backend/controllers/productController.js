const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const productsPath = path.join(__dirname, '../data/products.json');

// Get all products
const getProducts = (req, res) => {
  try {
    const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
    
    // Filter by query params if provided
    let filteredProducts = products;
    
    if (req.query.status) {
      filteredProducts = filteredProducts.filter(p => p.status === req.query.status);
    }
    
    if (req.query.category) {
      filteredProducts = filteredProducts.filter(p => p.category === req.query.category);
    }
    
    if (req.query.search) {
      const search = req.query.search.toLowerCase();
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(search) ||
        p.code.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
      );
    }
    
    res.json(filteredProducts);
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get product by ID
const getProductById = (req, res) => {
  try {
    const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
    const product = products.find(p => p.id === req.params.id);
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    console.error('Get product by ID error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create product
const createProduct = (req, res) => {
  try {
    const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
    
    const { code, name, description, category, price, cost, stock, minStock, unit, supplier } = req.body;
    
    // Validate required fields
    if (!code || !name || !price || stock === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Check if code already exists
    if (products.some(p => p.code === code)) {
      return res.status(400).json({ error: 'Product code already exists' });
    }
    
    // Determine status based on stock
    let status = 'active';
    if (stock === 0) {
      status = 'out_of_stock';
    } else if (minStock && stock <= minStock) {
      status = 'low_stock';
    }
    
    const newProduct = {
      id: `prod-${uuidv4().slice(0, 8)}`,
      code,
      name,
      description: description || '',
      category: category || 'Uncategorized',
      price: parseFloat(price),
      cost: parseFloat(cost) || 0,
      stock: parseInt(stock),
      minStock: parseInt(minStock) || 10,
      status,
      unit: unit || 'chiếc',
      supplier: supplier || '',
      images: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    products.push(newProduct);
    fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));
    
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Update product
const updateProduct = (req, res) => {
  try {
    const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
    const index = products.findIndex(p => p.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    const { code, name, description, category, price, cost, stock, minStock, unit, supplier, status } = req.body;
    
    // Check if new code conflicts with existing products
    if (code && code !== products[index].code) {
      if (products.some(p => p.code === code && p.id !== req.params.id)) {
        return res.status(400).json({ error: 'Product code already exists' });
      }
    }
    
    // Auto-update status based on stock if not manually set
    let finalStatus = status;
    if (!status && stock !== undefined) {
      if (stock === 0) {
        finalStatus = 'out_of_stock';
      } else if (minStock && stock <= minStock) {
        finalStatus = 'low_stock';
      } else {
        finalStatus = 'active';
      }
    }
    
    products[index] = {
      ...products[index],
      code: code || products[index].code,
      name: name || products[index].name,
      description: description !== undefined ? description : products[index].description,
      category: category || products[index].category,
      price: price !== undefined ? parseFloat(price) : products[index].price,
      cost: cost !== undefined ? parseFloat(cost) : products[index].cost,
      stock: stock !== undefined ? parseInt(stock) : products[index].stock,
      minStock: minStock !== undefined ? parseInt(minStock) : products[index].minStock,
      status: finalStatus || products[index].status,
      unit: unit || products[index].unit,
      supplier: supplier !== undefined ? supplier : products[index].supplier,
      updatedAt: new Date().toISOString()
    };
    
    fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));
    
    res.json(products[index]);
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete product
const deleteProduct = (req, res) => {
  try {
    const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
    const index = products.findIndex(p => p.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    products.splice(index, 1);
    fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Update stock (for inventory management)
const updateStock = (req, res) => {
  try {
    const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
    const index = products.findIndex(p => p.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    const { quantity, type } = req.body; // type: 'add' or 'subtract'
    
    if (!quantity || !type) {
      return res.status(400).json({ error: 'Missing quantity or type' });
    }
    
    const currentStock = products[index].stock;
    let newStock;
    
    if (type === 'add') {
      newStock = currentStock + parseInt(quantity);
    } else if (type === 'subtract') {
      newStock = currentStock - parseInt(quantity);
      if (newStock < 0) {
        return res.status(400).json({ error: 'Insufficient stock' });
      }
    } else {
      return res.status(400).json({ error: 'Invalid type. Use "add" or "subtract"' });
    }
    
    // Update status based on new stock
    let status = 'active';
    if (newStock === 0) {
      status = 'out_of_stock';
    } else if (products[index].minStock && newStock <= products[index].minStock) {
      status = 'low_stock';
    }
    
    products[index].stock = newStock;
    products[index].status = status;
    products[index].updatedAt = new Date().toISOString();
    
    fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));
    
    res.json(products[index]);
  } catch (error) {
    console.error('Update stock error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get low stock products
const getLowStock = (req, res) => {
  try {
    const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
    const lowStockProducts = products.filter(p => 
      p.status === 'low_stock' || p.status === 'out_of_stock'
    );
    
    res.json(lowStockProducts);
  } catch (error) {
    console.error('Get low stock error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  updateStock,
  getLowStock
};

