import React, { useState } from 'react';
import Modal from '../components/Modal';
import '../styles/ProductView.css';

const ProductView = ({ product, onUpdateProduct, onBack }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: product.name,
    count: product.count,
    width: product.size.width,
    height: product.size.height,
    imageUrl: product.imageUrl
  });

  const [comments, setComments] = useState(product.comments || []);
  const [newComment, setNewComment] = useState('');

  const openEditModal = () => setIsEditModalOpen(true);
  const closeEditModal = () => setIsEditModalOpen(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const saveChanges = () => {
    const updatedProduct = {
      ...product,
      name: formData.name,
      count: Number(formData.count),
      size: { width: Number(formData.width), height: Number(formData.height) },
      imageUrl: formData.imageUrl,
      comments
    };
    onUpdateProduct(updatedProduct);
    closeEditModal();
  };

  const addComment = () => {
    if (!newComment.trim()) return;
    const commentObj = {
      id: Date.now(),
      productId: product.id,
      description: newComment,
      date: new Date().toLocaleString()
    };
    const updatedComments = [...comments, commentObj];
    setComments(updatedComments);
    setNewComment('');
    onUpdateProduct({ ...product, comments: updatedComments });
  };

  const deleteComment = (id) => {
    const updatedComments = comments.filter(c => c.id !== id);
    setComments(updatedComments);
    onUpdateProduct({ ...product, comments: updatedComments });
  };

  return (
    <div className="product-view-container">
      <button onClick={onBack} className="back-button">Back</button>
      <h2>{product.name}</h2>
      {product.imageUrl && <img src={product.imageUrl} alt={product.name} className="product-view-image" />}
      <p>Count: {product.count}</p>
      <p>Width: {product.size.width}px</p>
      <p>Height: {product.size.height}px</p>

      <button onClick={openEditModal} className="edit-button">Edit Product</button>

      <h3>Comments</h3>
      <ul className="comments-list">
        {comments.map(c => (
            <li key={c.id}>
            <span>{c.description}</span>
            <span className="comment-date">({c.date})</span>
            <button onClick={() => deleteComment(c.id)} className="delete-comment-button">Delete</button>
            </li>
        ))}
        </ul>


      <div className="add-comment-container">
        <input
          type="text"
          placeholder="Add comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button onClick={addComment} className="add-comment-button">Add</button>
      </div>

      <Modal isOpen={isEditModalOpen} onClose={closeEditModal}>
        <h2>Edit Product</h2>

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
          <button onClick={saveChanges} className="modal-save-button">Save</button>
          <button onClick={closeEditModal} className="modal-cancel-button">Cancel</button>
        </div>
      </Modal>
    </div>
  );
};

export default ProductView;
