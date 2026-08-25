/**
 * Automatically parses any video URL (YouTube standard, shorts, youtu.be, Vimeo, direct MP4)
 * into a safe embed URL and thumbnail poster image.
 */
export interface ParsedVideo {
  embedUrl: string;
  isDirectVideo: boolean;
  thumbnailUrl?: string;
  provider: 'youtube' | 'vimeo' | 'direct' | 'unknown';
}

export function parseVideoUrl(url: string | undefined): ParsedVideo {
  if (!url || typeof url !== 'string') {
    return {
      embedUrl: '',
      isDirectVideo: false,
      provider: 'unknown'
    };
  }

  const trimmed = url.trim();

  // YouTube Shorts: https://www.youtube.com/shorts/VIDEO_ID
  const ytShortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (ytShortsMatch) {
    const videoId = ytShortsMatch[1];
    return {
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
      isDirectVideo: false,
      thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      provider: 'youtube'
    };
  }

  // YouTube standard / youtu.be / embed
  const ytMatch = trimmed.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([a-zA-Z0-9_-]{11})/);
  if (ytMatch) {
    const videoId = ytMatch[1];
    return {
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
      isDirectVideo: false,
      thumbnailUrl: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      provider: 'youtube'
    };
  }

  // Vimeo
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/[^\/]*\/videos\/|album\/\d+\/video\/|video\/|)(\d+)/);
  if (vimeoMatch) {
    const videoId = vimeoMatch[1];
    return {
      embedUrl: `https://player.vimeo.com/video/${videoId}?autoplay=1`,
      isDirectVideo: false,
      provider: 'vimeo'
    };
  }

  // Direct MP4 / WebM video
  if (trimmed.match(/\.(mp4|webm|ogg)($|\?)/i)) {
    return {
      embedUrl: trimmed,
      isDirectVideo: true,
      provider: 'direct'
    };
  }

  // Fallback as iframe
  return {
    embedUrl: trimmed,
    isDirectVideo: false,
    provider: 'unknown'
  };
}
