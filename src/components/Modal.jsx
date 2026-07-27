import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function Modal({ children }) {
  const ref = useRef(null);

  if (!ref.current) {
    ref.current = document.createElement("div");
  }

  useEffect(() => {
    const modalRoot = document.getElementById("modal");
    modalRoot.appendChild(ref.current);
    return () => {
      modalRoot.removeChild(ref.current);
    };
  }, []);

  return createPortal(
    <div className="portal-class  flex justify-center">{children}</div>,
    ref.current,
  );
}
