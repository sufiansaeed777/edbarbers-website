import { useState, useEffect } from 'react';

export default function OptimizedImage({ 
  src, 
  alt, 
  className = "", 
  priority = false,
  placeholder = "blur",
  blurDataURL = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
}) {
  const [imgSrc, setImgSrc] = useState(placeholder === "blur" ? blurDataURL : null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    // For priority images, load immediately
    if (priority) {
      loadImage();
    } else {
      // For non-priority images, use Intersection Observer
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              loadImage();
              observer.disconnect();
            }
          });
        },
        { rootMargin: '50px' }
      );

      const imgElement = document.querySelector(`[data-src="${src}"]`);
      if (imgElement) observer.observe(imgElement);

      return () => observer.disconnect();
    }
  }, [src, priority]);

  const loadImage = () => {
    // Try WebP first if the source is a JPEG
    const webpSrc = src.replace(/\.(jpg|jpeg)$/i, '.webp');
    const hasWebP = src.match(/\.(jpg|jpeg)$/i);
    
    if (hasWebP) {
      // Try loading WebP version first
      const webpImg = new Image();
      webpImg.src = webpSrc;
      webpImg.onload = () => {
        setImgSrc(webpSrc);
        setIsLoading(false);
      };
      webpImg.onerror = () => {
        // Fallback to original format
        const img = new Image();
        img.src = src;
        img.onload = () => {
          setImgSrc(src);
          setIsLoading(false);
        };
        img.onerror = () => {
          setError(true);
          setIsLoading(false);
        };
      };
    } else {
      // Load non-JPEG images normally
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setImgSrc(src);
        setIsLoading(false);
      };
      img.onerror = () => {
        setError(true);
        setIsLoading(false);
      };
    }
  };

  if (error) {
    return (
      <div className={`bg-brand-800 flex items-center justify-center ${className}`}>
        <span className="text-gray-500">Failed to load image</span>
      </div>
    );
  }

  // Generate WebP source for picture element
  const webpSrc = src.replace(/\.(jpg|jpeg)$/i, '.webp');
  const hasWebP = src.match(/\.(jpg|jpeg)$/i);

  return (
    <picture>
      {hasWebP && (
        <source 
          type="image/webp" 
          srcSet={imgSrc === webpSrc ? webpSrc : undefined}
        />
      )}
      <img
        data-src={src}
        src={imgSrc}
        alt={alt}
        className={`${className} ${isLoading ? 'blur-sm' : ''} transition-all duration-300`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}