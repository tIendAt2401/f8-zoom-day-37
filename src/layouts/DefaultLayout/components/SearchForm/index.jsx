import { useState } from 'react';
import styles from './SearchForm.module.scss'
import clsx from 'clsx';
import { faMagnifyingGlass, faX } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
function SearchForm(){
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className={styles.searchWrap}>
            <form className={styles.search} onSubmit={(e) => e.preventDefault()}>
                <span className={clsx(styles.search__icon, {
                    [styles.active]: isOpen
                })}>
                    <FontAwesomeIcon icon={faMagnifyingGlass} />
                </span>
                <input 
                    type="text" 
                    className={styles.search__input} 
                    placeholder='Tìm kiếm khóa học, bài viết, video, ....'
                    onFocus={() => setIsOpen(true)}
                    onBlur={() => setIsOpen(false)}
                />
                {isOpen && (
                    <button className={styles.search__clear} type='button'>
                        <FontAwesomeIcon icon={faX} />
                    </button>
                )}
            </form>
        </div>
    )
}
export default SearchForm;