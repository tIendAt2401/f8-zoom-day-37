import clsx from "clsx";
import styles from "./DropDownNotifications.module.scss";
const NOTICES = [
  {
    id: 1,
    type: "user",
    user: "Happy Coder",
    message: " đã thích bình luận của bạn.",
    time: "một ngày trước",
    unread: true,
  },
  {
    id: 2,
    type: "user",
    user: "Happy Coder",
    message: " đã nhắc tới bạn trong một bình luận.",
    time: "một ngày trước",
    unread: true,
  },
  {
    id: 3,
    type: "user",
    user: "Happy Coder",
    message: " đã thích bình luận của bạn.",
    time: "một ngày trước",
    unread: false,
  },
  {
    id: 4,
    type: "system",
    message: "Tóm tắt chương ",
    time: "một ngày trước",
    unread: true,
  },
  {
    id: 5,
    type: "system",
    message: "Tích hợp với Frontend ",
    time: "một ngày trước",
    unread: true,
  },
  {
    id: 6,
    type: "system",
    message: "Hoàn thiện phần sửa và xóa ",
    time: "một ngày trước",
    unread: false,
  },
  {
    id: 7,
    type: "system",
    message: "Tìm hiểu CRUD và REST API ",
    time: "một ngày trước",
    unread: false,
  },
];
function DropDownNotifications() {
  return (
    <div className={`notify-dropdown ${styles.dropdown}`}>
      <header className={styles.header}>
        <h6 className={styles.title}>Thông báo</h6>
        <button className={styles.markRead} type="button">
          Đánh dấu đã đọc
        </button>
      </header>
      <div className={styles.body}>
        <ul className={styles.list}>
          {NOTICES.map((item, index) => {
            const isUser = item.type === "user";
            return (
              <li
                key={index}
                className={clsx(styles.item, {
                  [styles.unread]: item.unread,
                })}
              >
                {/* Left */}
                <div className={styles.left}>
                    {isUser ? (
                        <div className={styles.avatar}>
                            <span>HC</span>
                            <span className={styles.react}>
                                👍
                            </span>
                        </div>
                    ) : (
                        <div className={styles.badgeF8}>F8</div>
                    )}
                </div>
                {/* Right */}
                <div className={styles.content}>
                    {isUser ? (
                        <p className={styles.text}>
                            <strong>{item.user}</strong> 
                            {item.message}
                        </p>
                    ) : (
                        <p className={styles.text}>
                            Bài học
                            <strong>{item.message}</strong>
                            mới được thêm vào.
                        </p>
                    )}
                    <span className={styles.time}>
                        {item.time}
                    </span>

                </div>
                {item.unread && (
                    <span className={styles.dot}/>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
export default DropDownNotifications;