import { Link } from 'react-router-dom'
import appLogo from '../../../../../src/assets/images/image.png'
import styles from './AppLogo.module.scss'
function AppLogo() {
    return (
        <h1 className={styles.appLogo}>
            <Link to={'/'} className={styles.brandLink}>
                <img className={styles.brandIcon} src={appLogo} alt="Hoc lap trinh de di lam" />
            </Link>
            <p className={styles.brandName}>Học Lập Trình Để Đi Làm</p>
        </h1>
    )
}
export default AppLogo;