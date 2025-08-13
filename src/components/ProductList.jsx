import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import Modal from '../components/Modal';
import { Product } from '../models/Product';

const ProductsListView = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProductName, setNewProductName] = useState('');

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const addProduct = () => {
    if (!newProductName) return;
    const newProduct = new Product(
      Date.now(),
      '',
      newProductName,
      1,
      200,
      200,
      '200g',
      []
    );
    setProducts(prev => [...prev, newProduct]);
    setNewProductName('');
    closeModal();
  };

  const deleteProduct = (product) => {
    if (window.confirm(`Delete ${product.name}?`)) {
      setProducts(prev => prev.filter(p => p.id !== product.id));
    }
  };

  return (
    <div>
      <h1>Products List</h1>
      <button onClick={openModal}>Add Product</button>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h2>Add New Product</h2>
        <input
          type="text"
          placeholder="Product Name"
          value={newProductName}
          onChange={e => setNewProductName(e.target.value)}
        />
        <button onClick={addProduct}>Add</button>
        <button onClick={closeModal}>Cancel</button>
      </Modal>

      {products
        .sort((a, b) => a.name.localeCompare(b.name) || a.count - b.count)
        .map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onDelete={deleteProduct}
            onEdit={() => alert('Edit modal placeholder')}
          />
        ))}
    </div>
  );
};

export default ProductsListView;
