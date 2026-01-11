import React from 'react'
import styles from './styles.module.css'
import facebookIcon from '../../assets/icons/facebook.svg'
import instagramIcon from '../../assets/icons/instagram.svg'
import twitterIcon from '../../assets/icons/twitter.svg'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.contacts}>
          <h4>Контакты</h4>
          <p>8 800 000 00 00</p>
          <p>emailexample@email.com</p>
        </div>

        <div className={styles.socials}>
          <a href="#">
            <img src={facebookIcon} alt="facebook" />
          </a>
          <a href="#">
            <img src={instagramIcon} alt="instagram" />
          </a>
          <a href="#">
            <img src={twitterIcon} alt="twitter" />
          </a>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>2024 Сникер-магазин. Все права защищены</p>

        <input
          type="email"
          placeholder="Введите свой email"
     
        />
      </div>
    </footer>
  )
}
export default Footer
