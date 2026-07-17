interface ConfirmDeleteModalProps {
  modalId: string;
  title: string;
  message: string;
  onConfirm: () => void | Promise<void>;
}

export function ConfirmDeleteModal({
  modalId,
  title,
  message,
  onConfirm,
}: ConfirmDeleteModalProps) {
  async function handleConfirm() {
    await onConfirm();

    (
      document.getElementById(
        modalId,
      ) as HTMLDialogElement
    )?.close();
  }

  return (
    <dialog id={modalId} className="modal">
      <div className="modal-box">

        <h3 className="font-bold text-xl text-error">
          {title}
        </h3>

        <p className="py-4">
          {message}
        </p>

        <div className="modal-action">

          <form method="dialog">
            <button className="btn">
              Cancelar
            </button>
          </form>

          <button
            className="btn btn-error"
            onClick={handleConfirm}
          >
            Excluir
          </button>

        </div>

      </div>
    </dialog>
  );
}