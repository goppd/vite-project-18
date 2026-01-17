import React, { useState } from 'react'
import styles from './styles.module.css'
import ProductCard from '../productCard'
import productsData from '../../data/products'
import News from '../news'

const Main = () => {
  const [products] = useState(productsData.slice(0, 3))

  return (
    <main className={styles.main}>
      <News />
      <h2>Товары</h2>

      <div className={styles.products}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  )
}

export default Main
