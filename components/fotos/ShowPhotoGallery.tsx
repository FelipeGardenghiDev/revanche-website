'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Calendar,
  MapPin,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Play,
  Images,
} from 'lucide-react';
import type { ShowPhotoAlbum } from '@/types/site';

interface ShowPhotoGalleryProps {
  albums: ShowPhotoAlbum[];
}

const INITIAL_VISIBLE = 24;
const LOAD_MORE_STEP = 24;

export const ShowPhotoGallery: React.FC<ShowPhotoGalleryProps> = ({ albums }) => {
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>(albums[0]?.id ?? '');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const touchStartX = useRef<number | null>(null);
  const gallerySectionRef = useRef<HTMLDivElement>(null);

  const selectedAlbum =
    albums.find((album) => album.id === selectedAlbumId) ?? albums[0];

  // Suporta link direto por hash, ex.: /fotos#2025-06-20-reestreia-hashtag-bar
  useEffect(() => {
    const hash = window.location.hash.replace('#', '').trim();
    if (!hash) return;
    const match = albums.find((a) => a.id === hash);
    if (match) {
      setSelectedAlbumId(match.id);
      setVisibleCount(INITIAL_VISIBLE);
    }
  }, [albums]);

  const handleSelectAlbum = (albumId: string) => {
    setSelectedAlbumId(albumId);
    setVisibleCount(INITIAL_VISIBLE);
    setLightboxIndex(null);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${albumId}`);
    }
  };

  const photos = selectedAlbum?.photos ?? [];
  const visiblePhotos = photos.slice(0, visibleCount);
  const remainingCount = Math.max(0, photos.length - visibleCount);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev + 1) % photos.length;
    });
  }, [photos.length]);

  // Atalhos de teclado e trava de scroll nos modais
  useEffect(() => {
    if (lightboxIndex === null && activeVideoId === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setActiveVideoId(null);
      } else if (lightboxIndex !== null) {
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, activeVideoId, showPrev, showNext]);

  if (!selectedAlbum) {
    return null;
  }

  const currentPhoto =
    lightboxIndex !== null ? photos[lightboxIndex] ?? null : null;

  return (
    <div className="space-y-10">
      {/* Seletor de Álbuns / Shows */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-black uppercase tracking-widest text-[#E5392B] flex items-center gap-1.5">
            <Images className="w-4 h-4" />
            <span>Selecione o Show ({albums.length} álbuns)</span>
          </span>
          <span className="text-xs font-semibold text-[#D9CDB5]/70">
            {albums.reduce((acc, a) => acc + a.photoCount, 0)} fotos no acervo
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {albums.map((album) => {
            const isSelected = album.id === selectedAlbum.id;
            return (
              <button
                key={album.id}
                type="button"
                onClick={() => handleSelectAlbum(album.id)}
                className={`group text-left rounded-lg overflow-hidden border-2 transition-all flex flex-col cursor-pointer bg-[#000000]/85 ${
                  isSelected
                    ? 'border-[#AB2217] shadow-[0_0_24px_rgba(171,34,23,0.45)]'
                    : 'border-[#D9CDB5]/20 hover:border-[#AB2217]/70'
                }`}
              >
                <div className="relative w-full aspect-[16/10] bg-[#0a0a0a] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={album.coverImage}
                    alt={album.eventName}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-black/80 border border-[#D9CDB5]/25 text-[10px] font-black uppercase text-[#D9CDB5] flex items-center gap-1">
                      <Camera className="w-3 h-3 text-[#E5392B]" />
                      {album.photoCount}
                    </span>
                    {album.youtubeShortId && (
                      <span className="px-2 py-0.5 rounded bg-[#AB2217] text-[10px] font-black uppercase text-white flex items-center gap-1">
                        <Play className="w-2.5 h-2.5 fill-current" />
                        Short
                      </span>
                    )}
                  </div>

                  <span className="absolute bottom-2 left-2.5 inline-flex items-center gap-1 text-[11px] font-black uppercase text-[#E5392B] drop-shadow">
                    <Calendar className="w-3 h-3" />
                    {album.date}
                  </span>
                </div>

                <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                  <h3
                    className={`text-sm font-black leading-snug line-clamp-2 transition-colors ${
                      isSelected
                        ? 'text-[#E5392B]'
                        : 'text-[#D9CDB5] group-hover:text-[#E5392B]'
                    }`}
                  >
                    {album.eventName}
                  </h3>
                  <p className="text-[11px] text-[#D9CDB5]/75 font-medium flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-[#AB2217] shrink-0" />
                    <span className="truncate">
                      {album.venue} • {album.city}
                    </span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cabeçalho do Álbum Ativo + Grade de Fotos */}
      <div
        ref={gallerySectionRef}
        id={selectedAlbum.id}
        className="bg-[#000000]/80 border-2 border-[#D9CDB5]/20 rounded-xl p-4 sm:p-6 lg:p-8 space-y-6 shadow-2xl"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D9CDB5]/15 pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase text-[#E5392B]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {selectedAlbum.date}
              </span>
              <span className="text-[#D9CDB5]/40">•</span>
              <span className="text-[#D9CDB5]/80">
                {selectedAlbum.photoCount}{' '}
                {selectedAlbum.photoCount === 1 ? 'foto' : 'fotos'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#D9CDB5] uppercase tracking-wide">
              {selectedAlbum.eventName}
            </h2>
            <p className="text-xs sm:text-sm text-[#D9CDB5]/80 font-medium flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#AB2217] shrink-0" />
              <span>
                {selectedAlbum.venue} — {selectedAlbum.city}
              </span>
            </p>
          </div>

          {selectedAlbum.youtubeShortId && (
            <button
              type="button"
              onClick={() => setActiveVideoId(selectedAlbum.youtubeShortId ?? null)}
              className="shrink-0 py-3 px-5 rounded bg-[#AB2217] hover:bg-[#E5392B] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-lg cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Assistir Mini-Clipe (YouTube)</span>
            </button>
          )}
        </div>

        {/* Grade Masonry Responsiva (preserva fotos verticais e horizontais sem cortar) */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Ampliar ${photo.alt}`}
              className="group relative block w-full break-inside-avoid rounded-lg overflow-hidden border border-[#D9CDB5]/20 hover:border-[#AB2217] bg-[#0a0a0a] transition-all cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5392B]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.thumb}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </button>
          ))}
        </div>

        {/* Carregar mais fotos */}
        {remainingCount > 0 && (
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + LOAD_MORE_STEP)}
              className="py-2.5 px-6 rounded bg-[#AB2217] hover:bg-[#E5392B] text-white text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
            >
              Carregar mais fotos ({remainingCount} restantes)
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(photos.length)}
              className="py-2.5 px-5 rounded border border-[#D9CDB5]/30 hover:border-[#AB2217] text-[#D9CDB5] hover:text-[#E5392B] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Ver todas ({photos.length})
            </button>
          </div>
        )}
      </div>

      {/* Lightbox em Tela Cheia */}
      {currentPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.alt}
          onClick={closeLightbox}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const diff = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(diff) > 50) {
              if (diff > 0) showPrev();
              else showNext();
            }
          }}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col items-center justify-between p-4 sm:p-6"
        >
          {/* Barra Superior */}
          <div
            className="w-full max-w-6xl flex items-center justify-between gap-4 text-[#D9CDB5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs font-black uppercase text-[#E5392B]">
                {lightboxIndex + 1} / {photos.length} • {selectedAlbum.date}
              </p>
              <p className="text-sm font-bold truncate">{selectedAlbum.eventName}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={currentPhoto.src}
                download={`${selectedAlbum.id}-${String(lightboxIndex + 1).padStart(3, '0')}.webp`}
                className="py-2 px-3 rounded border border-[#D9CDB5]/30 hover:border-[#AB2217] text-xs font-bold uppercase flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Baixar</span>
              </a>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fechar visualização"
                className="w-10 h-10 rounded-full border border-[#D9CDB5]/30 hover:border-[#AB2217] hover:text-[#E5392B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Imagem Principal + Setas */}
          <div
            className="relative flex-1 w-full max-w-6xl flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {photos.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Foto anterior"
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 rounded-full bg-black/75 border border-[#D9CDB5]/30 hover:border-[#AB2217] text-[#D9CDB5] hover:text-[#E5392B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              className="max-h-[78vh] max-w-[90vw] sm:max-w-[82vw] object-contain rounded border border-[#D9CDB5]/20 shadow-2xl select-none"
            />

            {photos.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Próxima foto"
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 rounded-full bg-black/75 border border-[#D9CDB5]/30 hover:border-[#AB2217] text-[#D9CDB5] hover:text-[#E5392B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          <p className="text-[11px] text-[#D9CDB5]/50 font-medium">
            Use as setas do teclado ou deslize para navegar • ESC para fechar
          </p>
        </div>
      )}

      {/* Modal de Mini-Clipe YouTube Short */}
      {activeVideoId && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mini-clipe do show no YouTube"
          onClick={() => setActiveVideoId(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            className="relative w-full max-w-[380px] space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-[#D9CDB5]">
              <span className="text-xs font-black uppercase tracking-wider text-[#E5392B]">
                Mini-Clipe • YouTube Shorts
              </span>
              <button
                type="button"
                onClick={() => setActiveVideoId(null)}
                aria-label="Fechar vídeo"
                className="w-9 h-9 rounded-full border border-[#D9CDB5]/30 hover:border-[#AB2217] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative w-full aspect-[9/16] rounded-lg overflow-hidden border-2 border-[#AB2217] bg-black shadow-2xl">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?autoplay=1&rel=0&modestbranding=1`}
                title="Mini-clipe do show"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
