import React from 'react';
import '../styles/ProductCard.css';

const ProductCard = ({ product, onDelete, onEdit, onClick }) => {
  return (
    <div className="product-card" onClick={onClick}>
      {product.imageUrl && (
        <img src={product.imageUrl} alt={product.name} className="product-image" />
      )}
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>Count: {product.count}</p>
        <div className="product-size">
          <span>Width: {product.size.width}px</span>
          <span>Height: {product.size.height}px</span>
        </div>
      </div>
      <div className="product-actions">
        <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="edit-button">Edit</button>
        <button onClick={(e) => { e.stopPropagation(); onDelete(product); }} className="delete-button">Delete</button>
      </div>
    </div>
  );
};

export default ProductCard;
