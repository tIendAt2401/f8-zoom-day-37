import { useState } from "react";
import styles from "./ModalDemo.module.scss";
import Modal from "../../components/Modal";
function CoreContent({ onClose }) {
  return (
    <div className={styles.modalWrapper}>
        <h1 className={styles.modalTitle}>Modal</h1>
        <p className={styles.modalDesc}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Porro, qui.</p>
        <button onClick={onClose}>&times;</button>
    </div>
  );
}
function ModalDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Modal Demo</h1>
          <p className={styles.desc}>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Doloremque, consectetur.
          </p>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.btnHero}
            onClick={() => setIsModalOpen(true)}
          >
            Xem Modal
          </button>
          
        </div>
      </section>
      <Modal
        isOpen={isModalOpen}
        onAfterOpen={() => console.log("Modal đã mở")}
        onAfterClose={() => console.log("Modal đã đóng")}
        onRequestClose={() => setIsModalOpen(false)}
        closeTimeoutMS={300}
        overlayClassName={styles['custom-overlay']}
        className={styles['custom-modal']}
        bodyOpenClassName="modal-open"
        htmlOpenClassName="modal-open"
        shouldCloseOnOverlayClick={true}
        shouldCloseOnEsc={true}
      >
        <CoreContent  isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}/>
      </Modal>
    </div>
  );
}
export default ModalDemo;
