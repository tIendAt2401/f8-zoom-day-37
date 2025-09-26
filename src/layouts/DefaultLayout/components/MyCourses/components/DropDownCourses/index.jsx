import styles from './DropDownCourses.module.scss';
const Courses = [
    {
        title: "Fullstack web",
        subtitle: 'Học cách đây một ngày trước',
        progress: 80,
    },
    {
        title: "HTML CSS Pro",
        subtitle: 'Học cách đây một ngày trước',
        progress: 90,
    },
];
function DropDownCourses() {
    return (
        <div className={styles.dropdown}>
            <div className={styles.header}>
                <h6 className={styles.title}>Khóa học của tôi</h6>
                <a href="#" className={styles.viewAll} onClick={(e) => e.preventDefault()}>Xem tất cả</a>
            </div>
            <ul className={styles.list}>
                {
                    Courses.map((course, index) => (
                        <li key={index}>
                            <a href="/" className={styles.item} onClick={(e) => e.preventDefault()}>
                                <div className={styles.thumb}>
                                    <span className={styles.thumb__logo}>
                                        {course.title}
                                    </span>
                                </div>
                                <div className={styles.info}>
                                    <h3 className={styles.name}>{course.title}</h3>
                                    <p className={styles.meta}>{course.subtitle}</p>
                                    <div className={styles.progress}>
                                        <div className={styles.progress__bar} style={{width: `${course.progress}%`}}></div>
                                    </div>
                                </div>
                            </a>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}
export default DropDownCourses;