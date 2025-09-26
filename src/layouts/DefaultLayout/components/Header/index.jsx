import AppLogo from '../AppLogo';
import MyCourses from '../MyCourses';
import Notification from '../Notification';
import SearchForm from '../SearchForm';
import UserMenu from '../UserMenu';
import styles from './Header.module.scss';
function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.header__inner}>
                <AppLogo/>
                <SearchForm/>
                <div className={styles.header__actions}>
                    <MyCourses/>
                    <Notification/>
                    <UserMenu/>
                </div>
            </div>
        </header>
    )
}
export default Header;