import type { GeneratedVideo } from '@/domain/types'
import { cn } from '@/utils/cn'
import { formatDuration } from '@/utils/format'

interface VideoPreviewProps {
  video: GeneratedVideo
  watermark: boolean
  size?: 'lg' | 'sm'
  className?: string
}

/**
 * 생성된 쇼츠의 정적 미리보기. 실제 영상 대신 화면 구성만 재현한다.
 * 결과 화면과 요금제 화면이 함께 쓰므로 features가 아닌 components에 둔다.
 */
export function VideoPreview({ video, watermark, size = 'lg', className }: VideoPreviewProps) {
  const [firstLine, secondLine] = video.headline
  const isLarge = size === 'lg'

  return (
    <figure
      className={cn(
        'relative flex aspect-9/16 shrink-0 flex-col overflow-hidden bg-sidebar text-white',
        isLarge ? 'w-72 rounded-phone p-4' : 'w-32 rounded-card p-2',
        className,
      )}
    >
      <figcaption className="sr-only">
        {video.title} 미리보기 ({watermark ? '워터마크 포함' : '워터마크 없음'})
      </figcaption>

      <div
        className={cn(
          'text-center font-extrabold leading-tight',
          isLarge ? 'mt-6 text-3xl' : 'mt-2 text-xs',
        )}
      >
        <p>{firstLine}</p>
        <p className="text-highlight">{secondLine}</p>
      </div>

      <div
        className={cn(
          'flex-1 bg-linear-to-br from-media-from to-media-to',
          isLarge ? 'mt-4 rounded-xl' : 'mt-2 rounded-lg',
        )}
      />

      {isLarge && (
        <>
          <p className="mt-3 line-clamp-2 text-sm font-semibold">{video.caption}</p>
          <div className="mt-2 flex items-center justify-between text-xs text-sidebar-ink">
            <span>@내채널</span>
            <span>{formatDuration(video.durationSec)}</span>
          </div>
        </>
      )}

      {watermark && (
        <span
          className={cn(
            'absolute rounded-md bg-black/60 font-bold text-white',
            isLarge ? 'right-6 bottom-24 px-2 py-1 text-xs' : 'right-3 bottom-3 px-1.5 py-0.5 text-xs',
          )}
        >
          ▶ ShortUs
        </span>
      )}
    </figure>
  )
}
