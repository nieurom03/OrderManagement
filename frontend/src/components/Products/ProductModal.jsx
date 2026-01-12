import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  createProductRequest,
  updateProductRequest,
} from '../../redux/actions/productActions';
import { selectProductsLoading } from '../../redux/selectors/productSelectors';
import './ProductModal.css';

const ProductModal = ({ product, onClose }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const loading = useSelector(selectProductsLoading);

  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    category: '',
    price: '',
    cost: '',
    stock: '',
    minStock: '10',
    unit: 'chiếc',
    supplier: '',
    status: 'active',
  });

  useEffect(() => {
    if (product) {
      setFormData({
        code: product.code || '',
        name: product.name || '',
        description: product.description || '',
        category: product.category || '',
        price: product.price || '',
        cost: product.cost || '',
        stock: product.stock || '',
        minStock: product.minStock || '10',
        unit: product.unit || 'chiếc',
        supplier: product.supplier || '',
        status: product.status || 'active',
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (product) {
      dispatch(updateProductRequest(product.id, formData));
    } else {
      dispatch(createProductRequest(formData));
    }

    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content product-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{product ? t('products.edit') : t('products.create')}</h2>
          <button className="modal-close" onClick={onClose}>
            <span className="material-icons">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-grid">
            <div className="form-group">
              <label>{t('products.code')} *</label>
              <input
                type="text"
                name="code"
                value={formData.code}
                onChange={handleChange}
                required
                placeholder="SP001"
              />
            </div>

            <div className="form-group">
              <label>{t('products.name')} *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder={t('products.namePlaceholder')}
              />
            </div>

            <div className="form-group full-width">
              <label>{t('products.description')}</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                placeholder={t('products.descriptionPlaceholder')}
              />
            </div>

            <div className="form-group">
              <label>{t('products.category')}</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder={t('products.categoryPlaceholder')}
              />
            </div>

            <div className="form-group">
              <label>{t('products.price')} * (VNĐ)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                step="1000"
                placeholder="1000000"
              />
            </div>

            <div className="form-group">
              <label>{t('products.cost')} (VNĐ)</label>
              <input
                type="number"
                name="cost"
                value={formData.cost}
                onChange={handleChange}
                min="0"
                step="1000"
                placeholder="800000"
              />
            </div>

            <div className="form-group">
              <label>{t('products.stock')} *</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                required
                min="0"
                placeholder="100"
              />
            </div>

            <div className="form-group">
              <label>{t('products.minStock')}</label>
              <input
                type="number"
                name="minStock"
                value={formData.minStock}
                onChange={handleChange}
                min="0"
                placeholder="10"
              />
            </div>

            <div className="form-group">
              <label>{t('products.unit')}</label>
              <input
                type="text"
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                placeholder="chiếc"
              />
            </div>

            <div className="form-group">
              <label>{t('products.supplier')}</label>
              <input
                type="text"
                name="supplier"
                value={formData.supplier}
                onChange={handleChange}
                placeholder={t('products.supplierPlaceholder')}
              />
            </div>

            <div className="form-group">
              <label>{t('products.status')}</label>
              <select name="status" value={formData.status} onChange={handleChange}>
                <option value="active">{t('products.active')}</option>
                <option value="low_stock">{t('products.lowStock')}</option>
                <option value="out_of_stock">{t('products.outOfStock')}</option>
                <option value="inactive">{t('products.inactive')}</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              {t('common.cancel')}
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? t('common.loading') : t('common.save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;

