import React, { useState } from 'react'
import styles from './styles.module.css'
import BtnAddToCart from '../../assets/icons/btnAddToCart.svg'

const ProductCard = ({ product }) => {
  const [added, setAdded] = useState(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || []
    return cart.some((item) => item.id === product.id)
  })

  const handleAdd = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || []
    const isInCart = cart.some((item) => item.id === product.id)

    if (isInCart) {
      localStorage.setItem(
        'cart',
        JSON.stringify(cart.filter((item) => item.id !== product.id))
      )
      setAdded(false)
    } else {
      localStorage.setItem('cart', JSON.stringify([...cart, product]))
      setAdded(true)
    }
  }

  return (
    <div className={styles.card}>
      <img src={product.image} alt={product.name} />

      <p className={styles.name}>{product.name}</p>
      <span>ЦЕНА:</span>
      <div className={styles.bottom}>
        <p className={styles.price}>{product.price} €</p>

        <button
          className={`${styles.addBtn} ${added ? styles.active : ''}`}
          onClick={handleAdd}
        >
          <img src={BtnAddToCart} alt="button" />
        </button>
      </div>
    </div>
  )
}
export default ProductCard
