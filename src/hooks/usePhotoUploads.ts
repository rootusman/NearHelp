import {useCallback, useEffect, useRef, useState} from 'react';
import {PickedPhoto} from '../utils/photoPicker';
import {startUpload} from '../utils/uploadPhoto';

export type PhotoStatus = 'uploading' | 'uploaded' | 'error';

export type PhotoItem = {
  id: string;
  uri: string;
  name: string;
  size: number;
  status: PhotoStatus;
  progress: number; // 0 to 100
};

export const usePhotoUploads = (initial: PhotoItem[] = []) => {
  const [photos, setPhotos] = useState<PhotoItem[]>(initial);
  const cancels = useRef<Record<string, () => void>>({});
  const counter = useRef(0);

  const patch = useCallback((id: string, changes: Partial<PhotoItem>) => {
    setPhotos(prev => prev.map(p => (p.id === id ? {...p, ...changes} : p)));
  }, []);

  const begin = useCallback(
    (photo: PhotoItem) => {
      cancels.current[photo.id] = startUpload(photo.uri, {
        onProgress: progress => patch(photo.id, {progress}),
        onDone: () => {
          delete cancels.current[photo.id];
          patch(photo.id, {status: 'uploaded', progress: 100});
        },
        onError: () => {
          delete cancels.current[photo.id];
          patch(photo.id, {status: 'error'});
        },
      });
    },
    [patch],
  );

  const add = useCallback(
    (picked: PickedPhoto[]) => {
      const items: PhotoItem[] = picked.map(p => {
        counter.current += 1;
        return {
          ...p,
          id: `photo-${Date.now()}-${counter.current}`,
          status: 'uploading',
          progress: 0,
        };
      });
      setPhotos(prev => [...prev, ...items]);
      items.forEach(begin);
    },
    [begin],
  );

  const remove = useCallback((id: string) => {
    cancels.current[id]?.();
    delete cancels.current[id];
    setPhotos(prev => prev.filter(p => p.id !== id));
  }, []);

  const retry = useCallback(
    (photo: PhotoItem) => {
      const fresh: PhotoItem = {...photo, status: 'uploading', progress: 0};
      patch(photo.id, {status: 'uploading', progress: 0});
      begin(fresh);
    },
    [begin, patch],
  );

  // Stop any running uploads when the screen closes, and start them again
  // when the person comes back to it
  const unfinished = useRef(initial.filter(p => p.status === 'uploading'));
  useEffect(() => {
    const active = cancels.current;
    unfinished.current.forEach(begin);
    return () => {
      Object.values(active).forEach(cancel => cancel());
    };
  }, [begin]);

  return {
    photos,
    add,
    remove,
    retry,
    isUploading: photos.some(p => p.status === 'uploading'),
    hasFailed: photos.some(p => p.status === 'error'),
  };
};