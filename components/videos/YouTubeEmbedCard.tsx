'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Play, Calendar, MapPin, Camera, ExternalLink } from 'lucide-react';
import type { ShowVideoRecap } from '@/types/site';

interface YouTubeEmbedCardProps {
  video: ShowVideoRecap;
}

export const YouTubeEmbedCard: React.FC<YouTubeEmbedCardProps> = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`
  );

  const isShort = video.isShort !== false;
  const watchUrl = isShort
    ? `https://www.youtube.com/shorts/${video.youtubeId}`
    : `https://youtu.be/${video.youtubeId}`;

  return (
    <div className="bg-[#000000]/90 border-2 border-[#D9CDB5]/25 hover:border-[#AB2217] rounded-lg overflow-hidden shadow-2xl flex flex-col transition-all">
      {/* Player / Thumbnail Click-to-Play */}
      <div
        className={`relative w-full bg-[#0a0a0a] overflow-hidden ${
          isShort ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        {isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Assistir ${video.title}`}
            className="group relative w-full h-full block text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5392B]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbSrc}
              alt={video.title}
              loading="lazy"
              decoding="async"
              onError={() => {
                if (!thumbSrc.endsWith('/hqdefault.jpg')) {
                  setThumbSrc(`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`);
                }
              }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30 group-hover:via-black/15 transition-colors" />

            {isShort && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#AB2217] text-white text-[10px] font-black uppercase tracking-widest shadow-md">
                YouTube Shorts
              </span>
            )}

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="w-16 h-16 rounded-full bg-[#AB2217]/95 group-hover:bg-[#E5392B] group-hover:scale-110 text-white flex items-center justify-center shadow-[0_0_25px_rgba(171,34,23,0.7)] transition-all">
                <Play className="w-7 h-7 fill-current ml-1" />
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Informações do Show */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-black uppercase text-[#E5392B]">
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>{video.date}</span>
          </div>
          <h3 className="text-base sm:text-lg font-black text-[#D9CDB5] leading-snug">
            {video.title}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-[#D9CDB5]/80 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#AB2217] shrink-0" />
            <span>
              {video.venue} • {video.city}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#D9CDB5]/10">
          {video.galleryId && (
            <Link
              href={`/fotos#${video.galleryId}`}
              className="flex-1 min-w-[120px] py-2 px-3 text-xs font-bold uppercase border border-[#D9CDB5]/30 text-[#D9CDB5] hover:border-[#AB2217] hover:text-[#AB2217] rounded flex items-center justify-center gap-1.5 transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Ver Fotos</span>
            </Link>
          )}
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[120px] py-2 px-3 text-xs font-bold uppercase bg-[#D9CDB5]/10 text-[#D9CDB5] hover:bg-[#AB2217] hover:text-white rounded flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>YouTube</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
