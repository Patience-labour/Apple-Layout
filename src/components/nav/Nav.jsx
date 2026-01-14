import { Cart, Logo, Search } from "../icons";
import styles from "./nav.module.css";
import Link from "next/link";

const Nav = () => {

  const navItem = [
    { name: <Logo className={styles.nav__logo} />, href: '#' },
    { name: 'Store', href: '#', type: 'text' },
    { name: 'Mac', href: '#', type: 'text' },
    { name: 'iPad', href: '#', type: 'text' },
    { name: 'iPhone', href: '#', type: 'text' },
    { name: 'Watch', href: '#', type: 'text' },
    { name: 'Vision', href: '#', type: 'text' },
    { name: 'Support', href: '#', type: 'text' },
    { name: <Search className={styles.nav__icon} />, href: '#' },
    { name: <Cart className={styles.nav__icon} />, href: '#' },
  ]

  return (
    <nav className={styles.nav}>
      <div className="container">
        <ul className={styles.nav__links}>
          {navItem.map((item, index) => (
            <li key={index} className={styles['nav__links-item'] + (item.type === 'text' ? ` ${styles['nav__links-item--text']}` : '')}>
              <Link className={styles.nav__link} href={item.href}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default Nav;