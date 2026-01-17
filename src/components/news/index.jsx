import React from 'react'
import styles from './styles.module.css'
import NewsBanner from '../../assets/images/Banner.svg'

const News = () => {
  return (
    <div className={styles.news}>
      <img src={NewsBanner} alt="Banner" className={styles.image} />
    </div>
  )
}
export default News
