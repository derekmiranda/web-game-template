import ReactModal, { type Props } from "react-modal";
import "./Modal.css";
import useDispatchers from "../../hooks/useDispatchers";

ReactModal.setAppElement("#root");

function CloseButton() {
  const { closeModal } = useDispatchers();
  return (
    <button
      className="modal-close-btn"
      onClick={() => {
        closeModal();
      }}
    >
      close
    </button>
  );
}

function TopRow() {
  return (
    <div className="modal-button-row">
      <div className="modal-title-bar">[title]</div>
    </div>
  );
}

export default function Modal(rest: Props) {
  return (
    <ReactModal
      style={{
        overlay: {
          background: "var(--modal-bg-color)",
        },
        content: {
          backgroundColor: "#242424",
          inset: "min(10%,160px) min(10%,300px)",
          height: "max-content",
          borderRadius: "var(--border-radius)",
          margin: "auto",
          maxHeight: "80%",
        },
      }}
      {...rest}
    >
      <CloseButton />
      <div className="modal-content">
        <TopRow />
        {/* modal content here */}
      </div>
    </ReactModal>
  );
}
