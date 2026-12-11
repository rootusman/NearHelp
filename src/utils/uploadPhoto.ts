type Handlers = {
  onProgress: (percent: number) => void;
  onDone: () => void;
  onError: (message: string) => void;
};

/**
 * SIMULATED upload. It counts from 0 to 100 in about two seconds.
 * TODO: replace with your real upload (for example a multipart POST)
 * and call onProgress / onDone / onError from its callbacks.
 * Returns a function that cancels the upload.
 */
export const startUpload = (
  _uri: string,
  {onProgress, onDone}: Handlers,
): (() => void) => {
  let progress = 0;

  const timer = setInterval(() => {
    progress = Math.min(100, progress + 8 + Math.floor(Math.random() * 10));
    onProgress(progress);
    if (progress >= 100) {
      clearInterval(timer);
      onDone();
    }
  }, 220);

  return () => clearInterval(timer);
};