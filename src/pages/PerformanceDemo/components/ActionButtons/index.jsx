import clsx from 'clsx';
import styles from './ActionButtons.module.scss'
import { memo } from 'react';
function ActionButtons({onIncrement, onReset}) {
    console.log("Render ActionButtons");
    return (
        <div className={styles.wrap}>
            <div className={styles.group}>
                <button type='button' className={clsx(styles.btn, styles.primmary)} onClick={onIncrement}>
                    Increase
                </button>
                <button type='button' className={clsx(styles.btn, styles.secondary)} onClick={onReset}>
                    Reset
                </button>
            </div>
        </div>
    )
}
export default memo(ActionButtons);