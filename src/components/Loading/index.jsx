import styles from './Loading.module.scss'
function Loading({text = "Loading...."}) {
    return (
        <div className={styles.root}>
            <div className={styles.spinner}></div>
            <span className={styles.loadingText}>{text}</span>
        </div>
    )
}
export default Loading;