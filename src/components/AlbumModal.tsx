import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";
import logo from "../assets/logo.png";
import type { AlbumItem } from "../data/albumData"; // keep your original import

// ---------- Local Types & Guards ----------
type BeforeAfter = { before: string; after: string };
type MediaObject = { src: string; caption?: string };
type Media = string | BeforeAfter | MediaObject;

// AlbumItem from your data might be compatible with Media; keep using AlbumItem but be defensive
const isString = (v: any): v is string => typeof v === "string";
const isBeforeAfter = (v: any): v is BeforeAfter =>
  v && typeof v === "object" && "before" in v && "after" in v;
const isMediaObject = (v: any): v is MediaObject =>
  v && typeof v === "object" && "src" in v && typeof v.src === "string";

// helper to extract a usable src for thumbnail/preview
const getSrc = (item: Media | AlbumItem): string => {
  if (isString(item)) return item;
  if (isBeforeAfter(item)) return item.after || item.before || "";
  if (isMediaObject(item)) return item.src;
  // fallback to empty string
  return "";
};

// 🔽 Updated getThumbnail function
const getThumbnail = (item: Media | AlbumItem): string => {
  const src = getSrc(item);

  // ================================
  // 🎥 Handle YouTube videos & Shorts
  // ================================
  if (src.includes("youtube.com") || src.includes("youtu.be")) {
    const getYouTubeId = (url: string) => {
      try {
        // Handle normal YouTube links (e.g., ?v=xxxx)
        if (url.includes("youtube.com")) {
          const id = new URL(url).searchParams.get("v");
          if (id) return id;
        }
        // Handle Shorts or youtu.be links
        const match = url.match(/(youtu\.be\/|shorts\/)([A-Za-z0-9_-]+)/);
        if (match) return match[2];
        return url.split("/").pop()?.split("?")[0] || null;
      } catch {
        return null;
      }
    };

    const id = getYouTubeId(src);
    if (id) {
      // Return YouTube thumbnail image
      return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
    }
  }

  // ================================
  // 📱 Handle Instagram Reels or Posts
  // ================================
  if (src.includes("instagram.com/reel") || src.includes("instagram.com/p")) {
    try {
      const parts = src.split("/");
      const shortcode =
        parts[parts.indexOf("reel") + 1] || parts[parts.indexOf("p") + 1];
      if (shortcode) {
        // ✅ Instagram blocks hotlinking; return embed URL instead for playing support
        return `https://www.instagram.com/reel/${shortcode}/embed`;
      }
    } catch {
      return src;
    }
  }

  // ================================
  // 🖼️ Default fallback (images/videos)
  // ================================
  return src;
};
// ---------- Props ----------
export interface AlbumModalProps {
  isOpen: boolean;
  onClose: () => void;
  albumTitle: string;
  images: AlbumItem[] | Record<string, AlbumItem[]>;
}

// ---------- Component ----------
const AlbumModal: React.FC<AlbumModalProps> = ({
  isOpen,
  onClose,
  albumTitle,
  images,
}) => {
  // ---------- State ----------
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
  const [currentAlbum, setCurrentAlbum] = useState<AlbumItem[]>([]);
  const [currentAlbumKey, setCurrentAlbumKey] = useState<string>("");
  const [isZoomed, setIsZoomed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });
  const [dragPos, setDragPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  }); // visible state for transforms
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const [viewMode, setViewMode] = useState<"single" | "grid">("single");
  const [savedScrollPosition, setSavedScrollPosition] = useState<number>(0);

  // ---------- Refs ----------
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const lastKeydownRef = useRef<number>(0);
  const lastScrollTimeRef = useRef<number>(0);
  // ---------- Derived / Memo ----------
  // Normalize images into current album when modal opens or images prop changes
  useEffect(() => {
    if (!isOpen) return;

    // if images is array, use it; if object, pick first key
    if (Array.isArray(images)) {
      setCurrentAlbum(images);
      setCurrentAlbumKey("");
    } else {
      const keys = Object.keys(images);
      const key = keys.length ? keys[0] : "";
      setCurrentAlbum(images[key] || []);
      setCurrentAlbumKey(key);
    }

    // reset viewer state only when modal opens
    setFullscreenIndex(null);
    setIsZoomed(false);
    setIsDragging(false);
    setDragPos({ x: 0, y: 0 });
    setZoomOrigin({ x: 50, y: 50 });
    setViewMode("single");
    setSavedScrollPosition(0);
  }, [isOpen, images]);

  // restore scroll when leaving fullscreen back to grid
  console.log(scrollRef.current, fullscreenIndex);
  useEffect(() => {
    if (fullscreenIndex === null && scrollRef.current) {
      requestAnimationFrame(() => {
        scrollRef.current!.scrollTop = savedScrollPosition || 0;
      });
    }
  }, [fullscreenIndex, savedScrollPosition]);

  // ---------- Preload neighbors for smoother navigation ----------
  const preloadNeighbor = useCallback(
    (index: number | null) => {
      if (index === null || currentAlbum.length === 0) return;
      const idxs = [index - 1, index + 1].map(
        (i) => (i + currentAlbum.length) % currentAlbum.length
      );
      idxs.forEach((i) => {
        const src = getSrc(currentAlbum[i]);
        if (
          src &&
          (src.endsWith(".jpg") ||
            src.endsWith(".jpeg") ||
            src.endsWith(".png") ||
            src.includes("data:"))
        ) {
          const im = new Image();
          im.src = src;
        }
      });
    },
    [currentAlbum]
  );

  useEffect(() => {
    preloadNeighbor(fullscreenIndex);
  }, [fullscreenIndex, preloadNeighbor]);

  // ---------- Navigation ----------
  const nextImage = useCallback(() => {
    if (fullscreenIndex === null || currentAlbum.length === 0) return;
    setIsZoomed(false);
    setIsDragging(false);
    setDragPos({ x: 0, y: 0 });
    setFullscreenIndex((prev) => (prev! + 1) % currentAlbum.length);
  }, [fullscreenIndex, currentAlbum.length]);

  const prevImage = useCallback(() => {
    if (fullscreenIndex === null || currentAlbum.length === 0) return;
    setIsZoomed(false);
    setIsDragging(false);
    setDragPos({ x: 0, y: 0 });
    setFullscreenIndex(
      (prev) => (prev! - 1 + currentAlbum.length) % currentAlbum.length
    );
  }, [fullscreenIndex, currentAlbum.length]);

  // ---------- Throttled scroll for gallery ----------
  const throttledScroll = useCallback((direction: "up" | "down") => {
    const now = Date.now();
    if (now - lastScrollTimeRef.current < 40) return; // throttle ~25fps
    lastScrollTimeRef.current = now;
    const scrollAmount = 50;
    if (!scrollRef.current) return;
    const nextTop =
      direction === "down"
        ? scrollRef.current.scrollTop + scrollAmount
        : scrollRef.current.scrollTop - scrollAmount;
    requestAnimationFrame(
      () => scrollRef.current && scrollRef.current.scrollTo({ top: nextTop })
    );
  }, []);

  // ---------- Keyboard shortcuts ----------
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      // small rate limit to avoid repeated handling in some browsers
      const now = Date.now();
      if (now - lastKeydownRef.current < 20) return;
      lastKeydownRef.current = now;

      if (!isOpen) return;
      const key = e.key;

      if (key === "Escape") {
        if (isZoomed) {
          // exit zoom
          setIsZoomed(false);
          setIsDragging(false);
          setDragPos({ x: 0, y: 0 });
        } else if (fullscreenIndex !== null) {
          // go back to gallery, preserve scroll
          if (scrollRef.current)
            setSavedScrollPosition(scrollRef.current.scrollTop);
          setFullscreenIndex(null);
        } else {
          onClose();
        }
      } else if (key === "ArrowLeft") {
        if (fullscreenIndex !== null) prevImage();
      } else if (key === "ArrowRight") {
        if (fullscreenIndex !== null) nextImage();
      } else if (key === " " || key === "Spacebar") {
        if (fullscreenIndex !== null) {
          e.preventDefault();
          nextImage();
        }
      } else if (key === "ArrowDown") {
        if (fullscreenIndex === null) {
          e.preventDefault();
          throttledScroll("down");
        }
      } else if (key === "ArrowUp") {
        if (fullscreenIndex === null) {
          e.preventDefault();
          throttledScroll("up");
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [
    isOpen,
    fullscreenIndex,
    isZoomed,
    nextImage,
    prevImage,
    onClose,
    throttledScroll,
  ]);

  // ---------- Section scroll (for object-based albums) ----------
  const scrollToSection = useCallback((name: string) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const el = document.getElementById(name);
    if (!el) return;

    const containerTop = container.getBoundingClientRect().top;
    const elTop = el.getBoundingClientRect().top;
    const targetTop = container.scrollTop + (elTop - containerTop) - 12; // slight padding
    container.scrollTo({ top: targetTop, behavior: "smooth" });
    setCurrentAlbumKey(name);
  }, []);

  // ---------- Zoom/pan event handlers ----------
  const onToggleZoom = useCallback(
    (e: React.MouseEvent) => {
      if (fullscreenIndex === null) return;
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setZoomOrigin({ x, y });

      if (!isZoomed) {
        setIsZoomed(true);
        setIsDragging(false);
        setDragPos({ x: 0, y: 0 });
      } else {
        setIsZoomed(false);
        setIsDragging(false);
        setDragPos({ x: 0, y: 0 });
      }
    },
    [fullscreenIndex, isZoomed]
  );

  const onMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!isZoomed) return;
      e.preventDefault();
      setIsDragging(true);
      dragStartRef.current = {
        x: e.clientX - dragPos.x,
        y: e.clientY - dragPos.y,
      };
    },
    [isZoomed, dragPos]
  );

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isZoomed || !isDragging || !dragStartRef.current) return;
      e.preventDefault();
      const deltaX = e.clientX - dragStartRef.current.x;
      const deltaY = e.clientY - dragStartRef.current.y;

      // clamp
      const clamp = (v: number, min = -1000, max = 1000) =>
        Math.max(min, Math.min(max, v));
      setDragPos({ x: clamp(deltaX, -600, 600), y: clamp(deltaY, -600, 600) });
    },
    [isZoomed, isDragging]
  );

  const onMouseUp = useCallback(() => {
    setIsDragging(false);
    dragStartRef.current = null;
  }, []);

  // Touch counterparts
  const onTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (!isZoomed) return;
      const t = e.touches[0];
      setIsDragging(true);
      dragStartRef.current = {
        x: t.clientX - dragPos.x,
        y: t.clientY - dragPos.y,
      };
    },
    [isZoomed, dragPos]
  );

  const onTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isZoomed || !isDragging || !dragStartRef.current) return;
      const t = e.touches[0];
      const deltaX = t.clientX - dragStartRef.current.x;
      const deltaY = t.clientY - dragStartRef.current.y;
      const clamp = (v: number, min = -1000, max = 1000) =>
        Math.max(min, Math.min(max, v));
      setDragPos({ x: clamp(deltaX, -600, 600), y: clamp(deltaY, -600, 600) });
    },
    [isZoomed, isDragging]
  );

  const onTouchEnd = useCallback(() => {
    setIsDragging(false);
    dragStartRef.current = null;
  }, []);

  // ---------- Image click open (handles sub-albums) ----------
  const handleImageClick = useCallback(
    (arr: AlbumItem[], idx: number, key?: string) => {
      if (scrollRef.current)
        setSavedScrollPosition(scrollRef.current.scrollTop);
      if (key && key !== currentAlbumKey) {
        setCurrentAlbumKey(key);
      }
      setCurrentAlbum(arr);
      setFullscreenIndex(idx);
    },
    [currentAlbumKey]
  );

  // ---------- Render helpers ----------
  // Before/After Slider component (memo-friendly)
  const BeforeAfterSlider: React.FC<{
  before: string;
  after: string;
  fullscreen?: boolean;
  alt?: string;
  onClick?: (e?: any) => void;
}> = ({
  before,
  after,
  fullscreen = false,
  alt = "Before/After",
  onClick,
}) => {
  const [position, setPosition] = useState(50);

  // Clamp position to stay between 0 and 100
  const handlePositionChange = (value: number) => {
    const clamped = Math.max(0, Math.min(100, value)); // stops overshoot
    setPosition(clamped);
  };

  return (
    <div
      onClick={onClick}
      className={`relative flex items-center justify-center ${
        fullscreen ? "w-[90vw] max-h-[80vh]" : "w-full h-full aspect-[4/5]"
      }`}
      aria-label={alt}
    >
      <ReactCompareSlider
        position={position}
        onPositionChange={handlePositionChange}
        boundsPadding={0} // ensures slider respects edges
        itemOne={
          <ReactCompareSliderImage
            src={before}
            alt={`${alt} before`}
            style={{ objectFit: "contain" }}
          />
        }
        itemTwo={
          <ReactCompareSliderImage
            src={after}
            alt={`${alt} after`}
            style={{ objectFit: "contain" }}
          />
        }
        className={`rounded-2xl overflow-hidden ${
          fullscreen ? "w-full h-[80vh] max-w-[90vw]" : "w-full h-full"
        }`}
        handle={
          <div className="w-10 h-10 bg-white/80 border border-black/20 rounded-full shadow-lg flex items-center justify-center">
            <span className="w-2 h-6 bg-gray-700 rounded-full" />
          </div>
        }
      />
      {/* Labels */}
      <span className="absolute top-3 left-3 bg-black/60 text-white text-xs sm:text-sm font-glida px-3 py-1 rounded-md">
        Before
      </span>
      <span className="absolute top-3 right-3 bg-black/60 text-white text-xs sm:text-sm font-glida px-3 py-1 rounded-md">
        After
      </span>
    </div>
  );
};
  // ---------- Render Media (image/video/youtube/reel/before-after) ----------
const renderMedia = useCallback(
  (item: AlbumItem | Media, idx: number, fullscreen = false) => {
    // --- Before/After Slider ---
    if (isBeforeAfter(item)) {
      return (
        <BeforeAfterSlider
          key={`ba-${idx}`}
          before={item.before}
          after={item.after}
          fullscreen={fullscreen}
          alt={`${albumTitle} - ${idx + 1}`}
        />
      );
    }

    const src = getSrc(item as any);
    if (!src) return null;

    // -------------------------
    // 🎥 YouTube / Shorts
    // -------------------------
    if (typeof src === "string" && (src.includes("youtube.com") || src.includes("youtu.be"))) {
      const getYouTubeId = (url: string) => {
        try {
          // Normal watch link
          if (url.includes("youtube.com/watch")) {
            return new URL(url).searchParams.get("v");
          }
          // Shorts or youtu.be link
          const match = url.match(/(youtu\.be\/|shorts\/)([A-Za-z0-9_-]+)/);
          if (match) return match[2];
          return url.split("/").pop()?.split("?")[0] || null;
        } catch {
          return null;
        }
      };

      const id = getYouTubeId(src);
      if (!id) return null;

      return (
        <div
          key={`yt-${idx}`}
          className={`${
            fullscreen ? "w-[90vw] h-[80vh]" : "w-full h-full aspect-[4/5]"
          } rounded-2xl overflow-hidden shadow-lg bg-black`}
        >
          <iframe
            src={`https://www.youtube.com/embed/${id}`}
            title={`YouTube video ${idx + 1}`}
            frameBorder={0}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      );
    }

    // -------------------------
    // 📱 Instagram Reels
    // -------------------------
    if (src.includes("instagram.com/reel")) {
      const shortcode = src.split("/reel/")[1]?.split("/")[0];
      if (!shortcode) return null;

      return (
        <div
          key={`reel-${idx}`}
          className={`${
            fullscreen ? "w-[400px] sm:w-[450px] h-[90vh]" : "w-full h-full aspect-[9/16]"
          } rounded-2xl overflow-hidden shadow-lg bg-black mx-auto flex items-center justify-center`}
        >
          <iframe
            src={`https://www.instagram.com/reel/${shortcode}/embed`}
            title={`Instagram Reel ${idx + 1}`}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            className="w-full h-full rounded-2xl"
          />
        </div>
      );
    }

    // -------------------------
    // 🎞️ Video File (.mp4, .webm, .mov)
    // -------------------------
    const lower = src.toLowerCase();
    if (
      lower.endsWith(".mp4") ||
      lower.endsWith(".webm") ||
      lower.endsWith(".mov")
    ) {
      return (
        <div
          key={`vid-${idx}`}
          className={`${
            fullscreen
              ? "max-h-[90vh] max-w-[95vw] flex items-center justify-center"
              : "w-full h-full aspect-[4/5]"
          } rounded-2xl overflow-hidden shadow-lg bg-black`}
        >
          <video
            controls
            autoPlay={fullscreen}
            loop
            muted
            playsInline
            className={`${
              fullscreen
                ? "max-h-[90vh] max-w-[95vw] object-contain"
                : "w-full h-full object-cover"
            }`}
          >
            <source src={src} />
            Your browser does not support the video tag.
          </video>
        </div>
      );
    }

    // -------------------------
    // 🖼️ Image
    // -------------------------
    const transformStyle: React.CSSProperties | undefined =
      fullscreen && isZoomed
        ? {
            transform: `scale(2) translate(${dragPos.x}px, ${dragPos.y}px)`,
            transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
            transition: isDragging ? "none" : "transform 0.2s ease-out",
          }
        : { transform: "scale(1)", transition: "transform 0.3s ease" };

    const cursorClass = fullscreen
      ? isZoomed
        ? isDragging
          ? "cursor-grabbing"
          : "cursor-grab"
        : "cursor-zoom-in"
      : "cursor-pointer";

    return (
      <motion.img
        key={`img-${idx}`}
        ref={fullscreen ? (imgRef as any) : null}
        src={src}
        alt={`${albumTitle} - ${idx + 1}`}
        loading="lazy"
        decoding="async"
        className={`rounded-2xl select-none ${
          fullscreen
            ? "max-h-[90vh] max-w-[95vw] object-contain"
            : "w-full h-full object-cover aspect-[4/5]"
        } ${cursorClass}`}
        style={transformStyle}
        onClick={fullscreen ? onToggleZoom : undefined}
        onMouseDown={fullscreen ? onMouseDown : undefined}
        onMouseMove={fullscreen ? onMouseMove : undefined}
        onMouseUp={fullscreen ? onMouseUp : undefined}
        onMouseLeave={fullscreen ? onMouseUp : undefined}
        onTouchStart={fullscreen ? onTouchStart : undefined}
        onTouchMove={fullscreen ? onTouchMove : undefined}
        onTouchEnd={fullscreen ? onTouchEnd : undefined}
      />
    );
  },
  [
    albumTitle,
    isZoomed,
    isDragging,
    dragPos,
    zoomOrigin,
    onToggleZoom,
    onMouseDown,
    onMouseMove,
    onMouseUp,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  ]
);
  // ---------- Grid rendering ----------

  const renderImageGrid = useCallback(
    (arr: AlbumItem[], name?: string) => {
      return (
        <div key={name || "main"} className={name ? "mb-12" : ""}>
          {name && (
            <div className="mb-6" id={`${name}`}>
              <h3 className="text-white text-2xl font-glida tracking-wide mb-2">
                {name}
              </h3>
              <div className="h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </div>
          )}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {arr.map((item, idx) => {
              const ba = isBeforeAfter(item);
              const thumbnail = getThumbnail(item);

              return (
                <motion.div
                  key={idx}
                  className="relative group overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-gray-800/30 to-gray-900/50 aspect-[4/5] border border-white/10 backdrop-blur-sm"
                  whileHover={{ scale: 1.03, y: -6 }}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                >
                  {ba ? (
                    <div
                      role="button"
                      tabIndex={0}
                      aria-label={`Open before/after ${idx + 1}`}
                      onClick={() => handleImageClick(arr, idx, name)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleImageClick(arr, idx, name);
                        }
                      }}
                      className="w-full h-full block focus:outline-none focus:ring-2 focus:ring-white/30 rounded-2xl cursor-pointer"
                    >
                      {renderMedia(item, idx)}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-500">
                        <div className="bg-white/20 backdrop-blur-md rounded-full p-4 border border-white/30">
                          <Eye className="text-white w-8 h-8" />
                        </div>
                      </div>
                      <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition">
                        Before/After
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleImageClick(arr, idx, name)}
                      className="w-full h-full block focus:outline-none focus:ring-2 focus:ring-white/30 rounded-2xl"
                      aria-label={`Open image ${idx + 1}`}
                    >
                      {thumbnail ? (
                        <img
                          src={thumbnail}
                          alt={`${albumTitle} ${idx + 1}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover rounded-2xl transition-transform duration-500 ease-out group-hover:scale-105"
                          draggable={false}
                        />
                      ) : (
                        <div className="w-full h-full bg-white/5 flex items-center justify-center">
                          No preview
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-md rounded-full p-2 sm:p-4 border border-white/30">
                          <Eye className="text-white w-4 h-4 sm:w-8 sm:h-8" />
                        </div>
                      </div>
                      <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-3 py-1  opacity-0 group-hover:opacity-100 transition">
                        {idx + 1}
                      </div>
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      );
    },
    [albumTitle, handleImageClick, renderMedia]
  );

  const renderGrid = useCallback(() => {
    console.log(Array.isArray(images), images);
    if (Array.isArray(images)) {
      return renderImageGrid(images);
    } else {
      return Object.entries(images).map(([k, arr]) => renderImageGrid(arr, k));
    }
  }, [images, renderImageGrid]);

  // ---------- Fullscreen grid (for viewMode grid inside fullscreen) ----------
  const renderFullscreenGrid = useCallback(() => {
    return (
      <div className="w-full h-full overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {currentAlbum.map((item, idx) => (
            <motion.div
              key={idx}
              className="relative group overflow-hidden rounded-xl shadow-lg bg-gradient-to-br from-gray-800/30 to-gray-900/50 aspect-square border border-white/10 backdrop-blur-sm cursor-pointer"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: idx * 0.02 }}
              onClick={() => {
                setViewMode("single");
                setFullscreenIndex(idx);
              }}
            >
              {isBeforeAfter(item) ? (
                <BeforeAfterSlider before={item.before} after={item.after} />
              ) : (
                <img
                  src={getSrc(item as any)}
                  alt={`img-${idx}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                <div className="bg-white/20 backdrop-blur-md rounded-full p-2 border border-white/30">
                  <Eye className="w-5 h-5 text-white" />
                </div>
              </div>

              <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition">
                {idx + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }, [currentAlbum]);

  // ---------- Early return if closed ----------
  if (!isOpen) return null;

  // ---------- Render ----------
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-gradient-to-br from-black/98 via-gray-900/95 to-black/98 backdrop-blur-2xl flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${albumTitle} gallery`}
        >
          <div
            className="relative w-full h-full max-w-[100%] 2xl:max-w-[1800px] 3xl:max-w-[2100px] mx-auto flex flex-col 
bg-gradient-to-br from-gray-900/40 via-gray-800/30 to-gray-900/40 
backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(212,175,55,0.15)]"
          >
            {/* Header */}
            {fullscreenIndex === null && (
              <div className="flex justify-between items-center px-4 sm:px-6 py-4 sm:py-5 bg-gradient-to-r from-gray/80 via-gray-900/60 to-gray/80 sticky top-0 z-10 border-b border-white/10 gap-2">
                <div className="flex flex-col sm:flex-row sm:items-center space-x-2 sm:space-x-3">
                  <img src={logo} alt="Logo" className="h-10 sm:h-10" />
                  <div className="hidden sm:block h-8 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent" />
                  <div className="text-white/80 text-lg sm:text-2xl font-glida">
                    {albumTitle}
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="group p-2 sm:p-3 bg-white/5 hover:bg-white/15 rounded-xl sm:rounded-2xl transition focus:outline-none focus:ring-2 focus:ring-white/30 border border-white/10"
                  aria-label="Close gallery"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </button>
              </div>
            )}
            {/* Content */}
            <div className="flex-1 overflow-hidden">
              {/* <AnimatePresence mode="wait"> */}
              {fullscreenIndex !== null && (
                <motion.div
                  key="viewer"
                  className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 via-black to-gray-700"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Top-left view toggles */}
                  <div className="absolute top-6 left-6 z-20 flex gap-2">
                    {/* <button
                      onClick={() => setViewMode("single")}
                      className={`group p-3 rounded-2xl transition focus:outline-none focus:ring-2 focus:ring-white/30 border ${
                        viewMode === "single"
                          ? "bg-white/15 border-white/30 text-white"
                          : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                      }`}
                      aria-label="Single view"
                    >
                      <Square className="w-5 h-5" />
                    </button> */}
                    {/* <button
                      onClick={() => setViewMode("grid")}
                      className={`group p-3 rounded-2xl transition focus:outline-none focus:ring-2 focus:ring-white/30 border ${
                        viewMode === "grid"
                          ? "bg-white/15 border-white/30 text-white"
                          : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                      }`}
                      aria-label="Grid view"
                    >
                      <Grid3X3 className="w-5 h-5" />
                    </button> */}
                  </div>

                  {/* Prev / Next (single view only) */}
                  {viewMode === "single" && currentAlbum.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute bottom-[4%] sm:bottom-auto left-6 z-20 p-3 sm:p-4 bg-black/50 hover:bg-black/60 sm:bg-white/5 sm:hover:bg-white/15 rounded-2xl text-white transition backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-white/30 border border-white/20 shadow-2xl"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-4 h-4 sm:w-7 sm:h-7" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute bottom-[4%] sm:bottom-auto right-6 z-20 p-3 sm:p-4 bg-black/50 hover:bg-black/60 sm:bg-white/5 sm:hover:bg-white/15 rounded-2xl text-white transition backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-white/30 border border-white/20 shadow-2xl"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-4 h-4 sm:w-7 sm:h-7" />
                      </button>
                    </>
                  )}

                  {/* Close */}
                  <button
                    onClick={() => {
                      if (scrollRef.current)
                        setSavedScrollPosition(scrollRef.current.scrollTop);
                      setFullscreenIndex(null);
                    }}
                    className="absolute top-6 right-6 z-20 p-3 bg-gray/5 hover:bg-white/15 rounded-2xl text-white transition focus:outline-none focus:ring-2 focus:ring-white/30 border border-white/10 shadow-2xl"
                    aria-label="Close"
                  >
                    <X className="w-6 h-6" />
                  </button>

                  {/* Main viewer */}
                  <div className="flex items-center justify-center w-full h-full p-4">
                    {viewMode === "single"
                      ? currentAlbum[fullscreenIndex] &&
                        renderMedia(
                          currentAlbum[fullscreenIndex],
                          fullscreenIndex,
                          true
                        )
                      : renderFullscreenGrid()}
                  </div>

                  {/* Top center counter / photos */}

                  {viewMode === "grid" && (
                    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-20 bg-white/10 backdrop-blur-xl text-white px-6 py-3 rounded-2xl text-sm font-glida border border-white/20 shadow-2xl">
                      <span className="text-white/80">
                        {currentAlbum.length}
                      </span>
                      <span className="text-white/40 mx-2">Photos</span>
                    </div>
                  )}
                </motion.div>
              )}
              {/* /* Gallery grid view */}
              {!Array.isArray(images) && (
                <div className="mb-6 sticky top-0 bg-gradient-to-r from-gray-900/80 to-gray-900/60 backdrop-blur-md py-3 -mt-3 z-10 border-b border-white/10">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {Object.keys(images).map((k) => (
                      <button
                        key={k}
                        onClick={() => scrollToSection(k)}
                        className={`relative px-4 md:px-6 py-1 md:py-2.5 rounded-full font-glida flex items-center gap-2 transition-all duration-300 backdrop-blur-md ${
                          currentAlbumKey === k
                            ? "bg-gradient-to-r from-white/20 to-black-500 text-[#dfce82] shadow-lg shadow-black/30 border border-white/30"
                            : "bg-white/10 text-gray-300 hover:text-[#dfce82] hover:bg-white/20 border border-white/20"
                        }`}
                        aria-label={`Jump to section ${k}`}
                      >
                        <span className="flex items-center gap-2 text-sm md:text-base">
                          {k}
                        </span>
                        {currentAlbumKey === k && (
                          <span className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-[#aa8344] animate-pulse" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <motion.div
                key="grid"
                ref={scrollRef}
                tabIndex={0}
                className={`h-full overflow-y-auto p-5 md:p-8 pt-0 md:pt-2 focus:outline-none scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent ${
                  !Array.isArray(images) ? "pt-0 md:pt-2" : "pt-3 md:pt-6"
                }`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32 }}
              >
                {renderGrid()}

                {currentAlbum.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-64 text-white/60">
                    <div className="w-16 h-16 bg-white/10 rounded-2xl mb-4 flex items-center justify-center border border-white/20">
                      <Eye className="w-8 h-8 text-white/40" />
                    </div>
                    <p className="text-lg font-glida">
                      No media found in this album
                    </p>
                    <p className="text-sm text-white/40 mt-2">
                      Check back later for new content
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AlbumModal;
