import { useCallback, useRef, useState } from "react";
import styles from "./ModalDemo.module.scss";
import Modal from "../../components/Modal";
function CoreContent({ onClose, onToggle }) {
  return (
    <div className={styles.modalWrapper}>
        <h1 className={styles.modalTitle}>Modal</h1>
        <p className={styles.modalDesc}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Porro, qui.</p>
        <button className={styles.closeBtn} onClick={onClose}>&times;</button>
        <button className={styles.toggleBtn} onClick={onToggle}>Toggle</button>
    </div>
  );
}
function ModalDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalRef= useRef(null);
  const handleRequestClose = useCallback(() => setIsModalOpen(false), []);
  const handleRequestOpen = useCallback(() => setIsModalOpen(true), []);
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
            onClick={() => modalRef.current.open()}
          >
            Xem Modal
          </button>
          
        </div>
      </section>
      <Modal
        ref= {modalRef}
        isOpen={isModalOpen}
        onAfterOpen={() => console.log("Modal đã mở")}
        onAfterClose={() => console.log("Modal đã đóng")}
        onRequestOpen={handleRequestOpen} // Modal gọi khi bấm open() qua ref
        onRequestClose={handleRequestClose} // Modal gọi khi ESC/overlay click/close button hoặc close() qua ref
        closeTimeoutMS={300}
        overlayClassName={styles['custom-overlay']}
        className={styles['custom-modal']}
        bodyOpenClassName="modal-open"
        htmlOpenClassName="modal-open"
        shouldCloseOnOverlayClick={true}
        shouldCloseOnEsc={true}
      >
        <CoreContent  isOpen={isModalOpen} onClose={() => modalRef.current.close()} onToggle={() => {
          console.log(123);
          modalRef.current.toggle();
          
        }}/>
      </Modal>
    </div>
  );
}
export default ModalDemo;
