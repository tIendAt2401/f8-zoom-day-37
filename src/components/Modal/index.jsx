import PropTypes from 'prop-types'
import styles from './Modal.module.scss'
import { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react'
import clsx from 'clsx';
function Modal(props, ref) {
    const {
    isOpen =false, 
    children,
    onAfterOpen,
    onAfterClose,
    onRequestClose,
    onRequestOpen,
    overlayClassName,
    className,
    bodyOpenClassName = 'modal-open',
    htmlOpenClassName = 'modal-open',
    shouldCloseOnOverlayClick = true,
    shouldCloseOnEsc = true,
    closeTimeoutMS = 0,
    } =props;
    const [closing, setClosing] = useState(false);
    useImperativeHandle(ref, () => {
        return {
            open :() => onRequestOpen(), 
            close : () => onRequestClose(),
            toggle :() => {
                if(isOpen) {
                    onRequestClose();
                }
                else {
                    onRequestOpen();
                }
            }
        }
    }, [isOpen, onRequestClose, onRequestOpen])
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const handleRequestClose = useCallback(() => {
        setClosing(true)
        setTimeout(onRequestClose, closeTimeoutMS);
    }, [closeTimeoutMS, onRequestClose])
    // Xử lý Esc
    useEffect(() => {
        if(!shouldCloseOnEsc) return;
        const onEsc = (e) => {
            if(e.key === "Escape") handleRequestClose();
        }
        document.addEventListener('keydown', onEsc);
        return () => {
            document.removeEventListener('keydown', onEsc)
        }
    }, [shouldCloseOnEsc, onRequestClose, handleRequestClose])
    useEffect(() => {
        if(isOpen && onAfterOpen) onAfterOpen();
    }, [isOpen, onAfterOpen])
    useEffect(() => {
        if(closing && onAfterClose){
            const timer = setTimeout(() => {
                onAfterClose();
                setClosing(false)
            }, closeTimeoutMS);
            return () => clearTimeout(timer);
        }
        
    }, [closeTimeoutMS, closing, onAfterClose])
    useEffect(() => {
        if(!isOpen || !bodyOpenClassName) return;
        document.body.classList.add(bodyOpenClassName);
        return () => document.body.classList.remove(bodyOpenClassName);
    }, [bodyOpenClassName, isOpen])
    useEffect(() => {
        if (!isOpen || !htmlOpenClassName) return;
        document.documentElement.classList.add(htmlOpenClassName);

        return () =>
            document.documentElement.classList.remove(htmlOpenClassName);
    }, [isOpen, htmlOpenClassName]);
    if (!isOpen && !closing) return null;
    const overlayCustom =
        typeof overlayClassName === 'string' && overlayClassName.trim()
            ? overlayClassName
            : styles.overlayDefault;

    const contentCustom =
        typeof className === 'string' && className.trim()
            ? className
            : styles.content;
    return (
        <div className={clsx(styles.modal)}>
            <div className={clsx(styles.contentBase, contentCustom)}>
                <div className={styles.body}>{children}</div>
            </div>
            <div className={clsx(styles.overlayBase, overlayCustom)} onClick={() => {
                if(shouldCloseOnOverlayClick) handleRequestClose();
            }}>
            </div>
        </div>
    )
}
Modal.propTypes = {
    isOpen: PropTypes.bool,
    children: PropTypes.node.isRequired,
    onAfterOpen: PropTypes.func,
    onAfterClose: PropTypes.func,
    onRequestClose: PropTypes.func,
    overlayClassName: PropTypes.string,
    className: PropTypes.string,
    bodyOpenClassName: PropTypes.string,
    htmlOpenClassName: PropTypes.string,
    shouldCloseOnOverlayClick: PropTypes.bool,
    shouldCloseOnEsc: PropTypes.bool,
    closeTimeoutMS: PropTypes.number,
};
export default forwardRef(Modal)