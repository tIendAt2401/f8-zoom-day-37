import { faArrowUp, faFolder, faHouse, faUser } from '@fortawesome/free-solid-svg-icons';
import styles from './SideBar.module.scss'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { NavLink } from 'react-router-dom';
const items = [
    { id: 'home', label: 'Home', icon: faHouse, to: '/' },
    { id: 'profile', label: 'Profile', icon: faUser, to: '/profile' },
    { id: 'modal', label: 'Modal', icon: faFolder, to: '/modal-demo' },
    { id: 'scroll', label: 'Scroll', icon: faArrowUp, to: '/scroll-demo' },
];
function SideBar() {
    return (
        <aside className={styles.sidebar}>
            <nav>
                <ul className={styles.list}>
                    {
                        items.map((item, index) => (
                            <li key={index} className={styles.listItem}>
                                <NavLink to={item.to} className={styles.item}>
                                    <span className={styles.item__icon}>
                                        <FontAwesomeIcon icon={item.icon}/>
                                    </span>
                                    <span className={styles.item__label}>
                                        {item.label}
                                    </span>
                                </NavLink>
                            </li>
                        ))
                    }
                </ul>
            </nav>
        </aside>
    )
}
export default SideBar;
