import { useEffect, useState } from 'react';
import appLogo from '../../../../assets/images/image.png';
import styles from './UserMenu.module.scss'
import UserDropDown from './components/UserDropDown';
function UserMenu(){
    const [isOpen, setIsOpen] = useState(false)
    useEffect(() => {
        const closeDropDown = (e) => {
            const usermenu = document.getElementById("user-menu");
            if(usermenu && !usermenu.contains(e.target)){
                setIsOpen(false)
            }
        }
        document.addEventListener("click", closeDropDown);
        return () => {
            document.removeEventListener("click", closeDropDown)
        }
    }, [])
    return (
        <div id='user-menu' className={styles.wrapper}>
            <button type='button' className={styles.userMenu} onClick={() => setIsOpen((prev) => !prev)}>
                <span className={styles.avatarWrap}>
                    <img className={styles.userMenu__avatar} src={appLogo} alt="Avatar" />
                    <span className={styles.crown} />
                </span>
            </button>
            {isOpen && <UserDropDown/>}
        </div>
    )
}
export default UserMenu;