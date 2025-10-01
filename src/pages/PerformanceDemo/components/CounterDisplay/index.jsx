import { memo } from 'react';
import styles from './CounterDisplay.module.scss'
function CounterDisplay({count}) {
    console.log("render-counterDisplay");
    return (
        <div className={styles.wrap}>
            <div className={styles.title}>Counter</div>
            <div className={styles.value}>{count}</div>
        </div>
    )
    
}
export default memo(CounterDisplay)