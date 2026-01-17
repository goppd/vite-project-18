import React, { useState } from 'react'
import styles from './styles.module.css'
import BtnRemove from '../../assets/icons/btnRemove.svg'

const Cart = () => {
  const [items, setItems] = useState(() => {
    return JSON.parse(localStorage.getItem('cart')) || []
  })

  const removeFromCart = (id) => {
    const updatedCart = items.filter((item) => item.id !== id)
    setItems(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0)

  return (
    <main className={styles.cart}>
      <h2>Корзина</h2>

      {items.length === 0 ? (
        <p className={styles.empty}>Корзина пуста</p>
      ) : (
        <div className={styles.cartWrapper}>
          <div className={styles.list}>
            {items.map((item) => (
              <div key={item.id} className={styles.item}>
                <img
                  src={item.image}
                  alt={item.name}
                  className={styles.image}
                />

                <div className={styles.info}>
                  <h3 className={styles.title}>{item.name}</h3>
                  <div className={styles.price}>
                    <p>ЦЕНА</p>
                    <span>{item.price} €</span>
                  </div>
                </div>

                <button
                  className={styles.remove}
                  onClick={() => removeFromCart(item.id)}
                >
                  <img src={BtnRemove} alt="btn" />
                </button>
              </div>
            ))}
          </div>

          <aside className={styles.cartSummary}>
            <h2>Итого</h2>

            <ul>
              {items.map((item) => (
                <li key={item.id} className={styles.name}>
                  {item.name}
                </li>
              ))}
            </ul>

            <div className={styles.total}>
              <p>ЦЕНА:</p>
              <span>{totalPrice} €</span>
            </div>
          </aside>
        </div>
      )}
    </main>
  )
}
export default Cart
