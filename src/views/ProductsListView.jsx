import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Modal from '../components/Modal';
import ProductView from './ProductView';
import '../styles/ProductsListView.css';

const ProductsListView = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Сортування збережене в LocalStorage
  const [sortMethod, setSortMethod] = useState(() => {
    return localStorage.getItem('sortMethod') || 'name';
  });

  const [formData, setFormData] = useState({
    name: '',
    count: 1,
    width: 200,
    height: 200,
    imageUrl: ''
  });

  useEffect(() => {
    const storedProducts = localStorage.getItem('products');
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    }
  }, []);

  const saveProducts = (updatedProducts) => {
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({ name: '', count: 1, width: 200, height: 200, imageUrl: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      count: product.count,
      width: product.size.width,
      height: product.size.height,
      imageUrl: product.imageUrl
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const saveProduct = () => {
    if (!formData.name.trim()) return; // Не можна додати порожній продукт

    if (editingProduct) {
      const updatedProducts = products.map(p =>
        p.id === editingProduct.id
          ? {
              ...p,
              name: formData.name,
              count: Number(formData.count),
              size: { width: Number(formData.width), height: Number(formData.height) },
              imageUrl: formData.imageUrl
            }
          : p
      );
      saveProducts(updatedProducts);
    } else {
      const newProduct = {
        id: Date.now(),
        name: formData.name,
        count: Number(formData.count),
        size: { width: Number(formData.width), height: Number(formData.height) },
        imageUrl: formData.imageUrl,
        comments: []
      };
      saveProducts([...products, newProduct]);
    }

    closeModal();
  };

  const deleteProduct = (product) => {
    if (window.confirm(`Delete ${product.name}?`)) {
      saveProducts(products.filter(p => p.id !== product.id));
    }
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSortMethod(value);
    localStorage.setItem('sortMethod', value);
  };

  if (selectedProduct) {
    return (
      <ProductView
        product={selectedProduct}
        onUpdateProduct={(updatedProduct) => {
          const updatedProducts = products.map(p =>
            p.id === updatedProduct.id ? updatedProduct : p
          );
          saveProducts(updatedProducts);
          setSelectedProduct(updatedProduct);
        }}
        onBack={() => setSelectedProduct(null)}
      />
    );
  }

  const sortedProducts = [...products].sort((a, b) => {
    if (sortMethod === 'name') return a.name.localeCompare(b.name);
    if (sortMethod === 'count') return a.count - b.count;
    if (sortMethod === 'nameCount') return a.name.localeCompare(b.name) || a.count - b.count;
    return 0;
  });

  return (
    <div className="products-list-container">
      <h1>Products List</h1>
      <button onClick={openAddModal} className="add-button">Add Product</button>

      <div className="sort-container">
        <label htmlFor="sort">Sort by:</label>
        <select id="sort" value={sortMethod} onChange={handleSortChange}>
          <option value="name">Name</option>
          <option value="count">Count</option>
          <option value="nameCount">Name + Count</option>
        </select>
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>

        <label>Product Name</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} />

        <label>Count</label>
        <input type="number" name="count" value={formData.count} onChange={handleChange} />

        <label>Width</label>
        <input type="number" name="width" value={formData.width} onChange={handleChange} />

        <label>Height</label>
        <input type="number" name="height" value={formData.height} onChange={handleChange} />

        <label>Image URL</label>
        <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} />

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
          <button onClick={saveProduct} className="modal-save-button">{editingProduct ? 'Save' : 'Add'}</button>
          <button onClick={closeModal} className="modal-cancel-button">Cancel</button>
        </div>
      </Modal>

      {sortedProducts.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={deleteProduct}
          onEdit={() => openEditModal(product)}
          onClick={() => setSelectedProduct(product)}
        />
      ))}
    </div>
  );
};

export default ProductsListView;
