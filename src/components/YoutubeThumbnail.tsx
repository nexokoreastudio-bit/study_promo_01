type Props = {
  youtubeId: string
  title: string
}

function YoutubeThumbnail({ youtubeId, title }: Props) {
  const href = `https://www.youtube.com/shorts/${youtubeId}`
  const thumb = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block aspect-[16/10] w-full overflow-hidden bg-deep-navy"
      aria-label={`${title} — YouTube에서 보기`}
    >
      <img
        src={thumb}
        alt={title}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 shadow-xl transition group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-vibrant-orange">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
      <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold text-white">
        ▶ YouTube Shorts
      </span>
    </a>
  )
}

export default YoutubeThumbnail
