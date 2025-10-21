// src/components/Modal.jsx
import {
  HiOutlineExclamationCircle,
  HiCheckCircle,
  HiXCircle,
} from "react-icons/hi";
import { useEffect, useState } from "react";
import "../assets/Modal.css"; // pastikan path benar

const Modal = ({
  show,
  onClose,
  type = "confirm", // success | error | confirm
  title,
  message,
  onConfirm,
}) => {
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    if (show) {
      setVisible(true);
    } else {
      // kasih delay biar animasi keluar kelihatan
      const timer = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [show]);

  if (!visible) return null;

  const config = {
    success: {
      icon: <HiCheckCircle className="mx-auto mb-4 h-14 w-14 text-white" />,
      buttons: (
        <button
          className="px-4 py-2 rounded-lg bg-white text-[#AD2426] "
          onClick={onClose}
        >
          OK
        </button>
      ),
    },
    error: {
      icon: <HiXCircle className="mx-auto mb-4 h-14 w-14 text-white" />,
      buttons: (
        <button
          className="px-4 py-2 rounded-lg bg-white text-[#AD2426] "
          onClick={onClose}
        >
          Tutup
        </button>
      ),
    },
    confirm: {
      icon: (
        <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-yellow-500" />
      ),
      buttons: (
        <>
          <button
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
            onClick={onConfirm}
          >
            Ya, hapus
          </button>
          <button
            className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-300  "
            onClick={onClose}
          >
            Batal
          </button>
        </>
      ),
    },
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50  
        ${show ? "fade-in" : "fade-out"}`}
    >
      <div
        className={`bg-[#AD2426] rounded-2xl shadow-2xl max-w-md w-full p-6 text-center
        ${show ? "bounce-in" : "bounce-out"}`}
      >
        {config[type].icon}
        <h3 className="mb-3 text-lg font-semibold text-white">
          {title}
        </h3>
        <p className="mb-6 text-white">{message}</p>
        <div className="flex justify-center gap-3">{config[type].buttons}</div>
      </div>
    </div>
  );
};

export default Modal;
