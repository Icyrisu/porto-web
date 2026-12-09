import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export interface ModalPayload {
  kicker: string;
  title: string;
  description: string;
  specs: string[];
  img?: string;
  width?: number;
  height?: number;
  alt?: string;
  isCertificate?: boolean;
}

interface DetailModalProps {
  item: ModalPayload | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ item, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item) {
      if (!dialog.open) {
        dialog.showModal();
      }
      closeBtnRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [item]);

  return (
    <dialog
      ref={dialogRef}
      className="detail-dialog"
      aria-labelledby="detail-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {item && (
        <div className="dialog-shell">
          <div className="dialog-bar">
            <span className="dialog-kicker">{item.kicker}</span>
            <button
              ref={closeBtnRef}
              type="button"
              className="dialog-close-btn"
              onClick={onClose}
              aria-label="Close detail dialog"
            >
              <X size={18} aria-hidden="true" />
              <span>Close (Esc)</span>
            </button>
          </div>

          <div className={`dialog-body ${item.isCertificate ? 'is-certificate' : ''}`}>
            {item.img && (
              <div className="dialog-media">
                <img
                  src={item.img}
                  alt={item.alt ?? item.title}
                  width={item.width ?? 800}
                  height={item.height ?? 600}
                  decoding="async"
                />
              </div>
            )}

            <div className="dialog-info">
              <h2 id="detail-modal-title">{item.title}</h2>
              <p className="dialog-desc">{item.description}</p>
              <ul className="spec-list" aria-label="Technical specifications">
                {item.specs.map((spec) => (
                  <li key={spec} className="spec-chip">
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
