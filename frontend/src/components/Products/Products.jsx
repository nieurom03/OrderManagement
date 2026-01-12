import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import {
  fetchProductsRequest,
  deleteProductRequest,
} from '../../redux/actions/productActions';
import {
  selectProducts,
  selectProductsLoading,
} from '../../redux/selectors/productSelectors';
import ProductModal from './ProductModal';
import './Products.css';

const Products = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const products = useSelector(selectProducts);
  const loading = useSelector(selectProductsLoading);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchProductsRequest());
  }, [dispatch]);

  const handleCreate = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t('products.confirmDelete'))) {
      dispatch(deleteProductRequest(id));
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      active: { label: t('products.active'), class: 'status-active' },
      low_stock: { label: t('products.lowStock'), class: 'status-low-stock' },
      out_of_stock: { label: t('products.outOfStock'), class: 'status-out-of-stock' },
      inactive: { label: t('products.inactive'), class: 'status-inactive' },
    };
    const statusInfo = statusMap[status] || statusMap.active;
    return <span className={`status-badge ${statusInfo.class}`}>{statusInfo.label}</span>;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="products-container">
      <div className="products-header">
        <h1>{t('products.title')}</h1>
        <button className="btn-primary" onClick={handleCreate}>
          <span className="material-icons">add</span>
          {t('products.create')}
        </button>
      </div>

      <div className="products-filters">
        <div className="filter-search">
          <span className="material-icons">search</span>
          <input
            type="text"
            placeholder={t('products.searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-status">
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">{t('products.allStatus')}</option>
            <option value="active">{t('products.active')}</option>
            <option value="low_stock">{t('products.lowStock')}</option>
            <option value="out_of_stock">{t('products.outOfStock')}</option>
            <option value="inactive">{t('products.inactive')}</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading">{t('common.loading')}</div>
      ) : (
        <div className="products-table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th>{t('products.code')}</th>
                <th>{t('products.name')}</th>
                <th>{t('products.category')}</th>
                <th>{t('products.price')}</th>
                <th>{t('products.stock')}</th>
                <th>{t('products.status')}</th>
                <th>{t('common.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <span className="product-code">{product.code}</span>
                  </td>
                  <td>
                    <div className="product-name-cell">
                      <strong>{product.name}</strong>
                      {product.description && (
                        <div className="product-description">{product.description}</div>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className="category-badge">{product.category}</span>
                  </td>
                  <td>
                    <div className="price-cell">
                      <strong>{formatCurrency(product.price)}</strong>
                      {product.cost > 0 && (
                        <div className="cost-price">{formatCurrency(product.cost)}</div>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="stock-cell">
                      <span className={`stock-count ${product.stock <= product.minStock ? 'low' : ''}`}>
                        {product.stock}
                      </span>
                      <span className="stock-unit">/ {product.minStock} {product.unit}</span>
                    </div>
                  </td>
                  <td>{getStatusBadge(product.status)}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-icon"
                        onClick={() => handleEdit(product)}
                        title={t('common.edit')}
                      >
                        <span className="material-icons">edit</span>
                      </button>
                      <button
                        className="btn-icon btn-delete"
                        onClick={() => handleDelete(product.id)}
                        title={t('common.delete')}
                      >
                        <span className="material-icons">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <div className="no-data">
              <span className="material-icons">inventory_2</span>
              <p>{t('products.noProducts')}</p>
            </div>
          )}
        </div>
      )}

      {isModalOpen && (
        <ProductModal
          product={selectedProduct}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default Products;

