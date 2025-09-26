import styles from './UserDropDown.module.scss'
import appLogo from '../../../../../../assets/images/image.png'
const MENU_TOP = [
    { label: 'Viết blog', href: '#' },
    { label: 'Bài viết của tôi', href: '#' },
    { label: 'Bài viết đã lưu', href: '#' },
];

const MENU_BOTTOM = [
    { label: 'Cài đặt', href: '#' },
    { label: 'Đăng xuất', href: '#' },
];
function UserDropDown() {
    return (
        <div className={`user-dropdown ${styles.dropdown}`}>
            <div className={styles.header}>
                <div className={styles.avatarWrap}>
                    <img src={appLogo} alt="Avatar"  className={styles.avatar}/>
                    <span className={styles.crown}></span>
                </div>
                <div className={styles.info}>
                    <div className={styles.name}>Nguyen Dat</div>
                    <div className={styles.username}>DatNT</div>
                </div>
            </div>
            <div className={styles.divider}/>
            <a href="#" className={styles.item} onClick={(e) => e.preventDefault()}>Trang cá nhân</a>
             <div className={styles.divider}/>
            <nav className={styles.menu}>
                {
                    MENU_TOP.map((menu, index) => (
                        <a key={index} className={styles.item} href={menu.href} onClick={(e) => e.preventDefault()}>
                            {menu.label}
                        </a>
                    ))
                }
            </nav>
            <div className={styles.divider}/>
            <nav className={styles.menu}>
                {MENU_BOTTOM.map((menu, index) => (
                    <a
                        key={index}
                        className={styles.item}
                        href={menu.href}
                        onClick={(e) => e.preventDefault()}
                    >
                        {menu.label}
                    </a>
                ))}
            </nav>
        </div>
    )
}
export default UserDropDown;