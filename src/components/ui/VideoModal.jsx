import { useEffect, useRef } from 'react';
import ReactPlayer from 'react-player';

export function VideoModal({
  onCloseVideoModal,
  isOpen,
  videoUrl,
  trackVideo = false,
  handleProgress,
}) {
  const dialogRef = useRef(null);
  const playerRef = useRef(null);

  function handleTimeUpdate() {
    if (!trackVideo || !playerRef.current) {
      return;
    }

    const currentTime = playerRef.current.currentTime;
    const duration = playerRef.current.duration;

    const played = currentTime / duration;
    handleProgress(played);
  }

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = 'hidden';
    } else if (dialog.open) {
      dialog.close();
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  function handleDialogClick(event) {
    if (event.target === dialogRef.current) {
      onCloseVideoModal();
    }
  }

  return (
    // Нативный dialog: top layer, Escape и ::backdrop из коробки.
    // Клик по оверлею — pointer-жест; закрытие с клавиатуры даёт сам dialog (Escape).
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      aria-label="Video"
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none items-center justify-center border-0 bg-transparent p-4 text-white open:flex open:visible backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      onClose={onCloseVideoModal}
      onClick={handleDialogClick}
    >
      {/* Контейнер модального окна — адаптивное соотношение сторон 16:9 */}
      <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl">
        {/* Кнопка-крестик в углу */}
        <button
          onClick={onCloseVideoModal}
          type="button"
          aria-label="Закрыть видео"
          className="absolute top-3 right-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {isOpen ? (
          <ReactPlayer
            ref={playerRef}
            src={videoUrl}
            width="100%"
            height="100%"
            className="absolute inset-0 block h-full w-full"
            controls={true}
            onTimeUpdate={trackVideo ? handleTimeUpdate : undefined}
          />
        ) : null}
      </div>
    </dialog>
  );
}

export default VideoModal;
