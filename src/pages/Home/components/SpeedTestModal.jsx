import { useState } from "react";

export default function SpeedTestModal({ onClose }) {
  return (
    <Modal onClose={onClose}>
      <iframe src="//openspeedtest.com/speedtest" className="h-[600px] w-[1000px]"></iframe>
    </Modal>
  );
}

function Modal({ children, onClose }) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4 h-screen"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white h-auto w-auto"
      >
        {children}
      </div>
    </div>
  );
}
