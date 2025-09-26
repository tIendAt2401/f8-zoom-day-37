import { useEffect, useState } from 'react';
import styles from './GoToTop.module.scss';
import clsx from 'clsx';
const THRESHOLD = 300;
function GoToTop(){
    const [visible, setVisible] =useState(false);
    useEffect(() => {
        const handleScroll = () => {
            console.log(123);
            setVisible(window.scrollY > THRESHOLD);
        }
        window.addEventListener("scroll", handleScroll)
        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [])
    const scrollToTop =() => {
        window.scrollTo({top: 0, behavior: "smooth"})
    }
    return (
        <button type='button' className={clsx(styles.goToTop, {
            [styles.active] : visible,
        })}
        onClick={scrollToTop}
        >
            <span className={styles.icon}>↑</span>
        </button>
    )
}
export default GoToTop;