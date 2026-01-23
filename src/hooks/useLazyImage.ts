import { useState, useEffect, useRef } from 'react';
import type { RefObject } from 'react';

interface LazyImageOptions {
  threshold?: number;
  rootMargin?: string;
}

/**
 * Custom hook for lazy loading images
 */
export function useLazyImage(
  options: LazyImageOptions = {}
): [RefObject<HTMLImageElement>, boolean] {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!imgRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '50px',
      }
    );

    observer.observe(imgRef.current);

    return () => {
      observer.disconnect();
    };
  }, [options.threshold, options.rootMargin]);

  useEffect(() => {
    if (isInView && imgRef.current && !isLoaded) {
      const img = imgRef.current;
      const src = img.dataset.src;

      if (src) {
        img.src = src;
        img.onload = () => setIsLoaded(true);
      }
    }
  }, [isInView, isLoaded]);

  return [imgRef as RefObject<HTMLImageElement>, isLoaded];
}
