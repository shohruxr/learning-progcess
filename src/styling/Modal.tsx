import { useState } from "react";
import styles from "./Modal.module.css";
const Modal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      {isOpen && (
        <div className={styles.modal}>
          <div className={styles.overlay}>
            <h1 className={styles.heading}>Modal Title</h1>
            <p>This is a simple modal!</p>
            <button onClick={() => setIsOpen(false)}>Close Modal</button>
          </div>
        </div>
      )}
    </div>
  );
};
export default Modal;
