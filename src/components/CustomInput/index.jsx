import { forwardRef, useImperativeHandle, useRef } from 'react'
import styles from './CustomInput.module.scss'
function CustomInput({label, placeholder, ...rest}, ref) {
    const inputRef = useRef();
    useImperativeHandle(ref, () => ({
        focus: () => {
            inputRef.current.focus();
        }, 
        blur : () => {
            inputRef.current.blur();
        },
        getValue: () => inputRef.current.value
    }), [])
    return (
        <>
            <label className={styles.wrap}>
                <span className={styles.label}>{label}</span>
                <input 
                    type="text" 
                    ref={inputRef} 
                    placeholder={placeholder}
                    {...rest}
                    className={styles.input}
                />
            </label>
        </>
    )
}
export default forwardRef(CustomInput);