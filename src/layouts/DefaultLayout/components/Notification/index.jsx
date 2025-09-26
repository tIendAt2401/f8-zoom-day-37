import { useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import styles from './Notification.module.scss'
import { faBell } from "@fortawesome/free-solid-svg-icons";
import DropDownNotifications from "./components/DropDownNotifications";
function Notification() {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const closeNotification = (e) => {
      const notification = document.getElementById("notification");
      if (notification && !notification.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", closeNotification)
    return () => {
        document.removeEventListener("click", closeNotification)
    }
  }, []);
  return (
    <div className={styles.wrapper} id="notification">
        <button type="button" className={styles.notify} onClick={() => setIsOpen((prev) => !prev)}>
            <FontAwesomeIcon className={styles.notify__icon} icon={faBell} />
            <span className={styles.notify__badge}>9</span>
        </button>
        {/* Dropdown */}
        {isOpen && <DropDownNotifications/>}
    </div>
  )
}
export default Notification;
