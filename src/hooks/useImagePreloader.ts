"use client";

import { useEffect, useState } from "react";

type ImagePreloadState = {
  images: HTMLImageElement[];
  progress: number;
  isReady: boolean;
  failedPaths: string[];
};

export const useImagePreloader = (paths: string[]): ImagePreloadState => {
  const [state, setState] = useState<ImagePreloadState>({
    images: [],
    progress: 0,
    isReady: false,
    failedPaths: []
  });

  useEffect(() => {
    let isCancelled = false;

    if (paths.length === 0) {
      queueMicrotask(() => {
        if (!isCancelled) {
          setState({
            images: [],
            progress: 100,
            isReady: true,
            failedPaths: []
          });
        }
      });

      return () => {
        isCancelled = true;
      };
    }

    let settledCount = 0;
    const loadedImages: HTMLImageElement[] = new Array(paths.length);
    const failures: string[] = [];

    queueMicrotask(() => {
      if (!isCancelled) {
        setState({
          images: [],
          progress: 0,
          isReady: false,
          failedPaths: []
        });
      }
    });

    const markSettled = () => {
      settledCount += 1;
      const nextProgress = Math.round((settledCount / paths.length) * 100);

      if (!isCancelled) {
        setState((current) => ({
          ...current,
          progress: nextProgress
        }));
      }

      if (settledCount === paths.length && !isCancelled) {
        setState({
          images: loadedImages.filter(Boolean),
          progress: 100,
          isReady: loadedImages.some(Boolean),
          failedPaths: failures
        });
      }
    };

    paths.forEach((path, index) => {
      const img = new Image();

      img.onload = () => {
        // img.decode() waits for full pixel decode, not just download complete.
        // Without this, drawImage() on an async-decoding image silently draws nothing.
        (img.decode ? img.decode() : Promise.resolve())
          .then(() => {
            if (!isCancelled) {
              loadedImages[index] = img;
            }
            markSettled();
          })
          .catch(() => {
            // Decode failed — still include the image; drawImage will do its best
            if (!isCancelled) {
              loadedImages[index] = img;
            }
            markSettled();
          });
      };

      img.onerror = () => {
        failures.push(path);
        markSettled();
      };

      img.src = path;
    });

    return () => {
      isCancelled = true;
    };
  }, [paths]);

  return state;
};
