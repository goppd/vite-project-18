import React from 'react'
import styles from './styles.module.css'
import SnapchatIcon from '../../assets/icons/snapchat.svg'
import FacebookIcon from '../../assets/icons/fb.svg'
import TwitterIcon from '../../assets/icons/x.svg'

const Contacts = () => {
  return (
    <main className={styles.contacts}>
      <h2>Контакты</h2>
      <p>8 800 000 00 00</p>
      <p>emailexample@email.com</p>
      <div className={styles.wrapper}>
        <div className={styles.form}>
          <div className={styles.row}>
            <input type="email" placeholder="Ваш email" />
            <input type="text" placeholder="Ваше имя" />
          </div>

          <textarea placeholder="Введите сообщение" />
        </div>

        <div className={styles.socials}>
          <p>Найдите нас:</p>

          <div className={styles.icons}>
            <img src={SnapchatIcon} alt="Snapchat" />
            <img src={FacebookIcon} alt="Facebook" />
            <img src={TwitterIcon} alt="X" />
          </div>
        </div>
      </div>
      <button className={styles.submit}>Отправить</button>
    </main>
  )
}

export default Contacts
