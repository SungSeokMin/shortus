import type { CreateSource, GeneratedVideo, VideoSource } from '@/domain/types'

/** 2026-12-01 쇼더스에서 실제로 만든 쇼츠의 메타데이터를 옮겨 왔다. */
export const GENERATED_VIDEO: GeneratedVideo = {
  id: 'fe0273e6',
  title: '"구글 AI가 달라졌다"… 제미나이 성능 도약 비결은',
  headline: ['구글 AI의', '비결은?'],
  caption: '구글이 공개한 새로운 AI 모델이 주요 성능 지표에서 크게 앞섰습니다.',
  durationSec: 44,
  width: 1080,
  height: 1920,
  sourceDomain: 'n.news.naver.com',
  estimatedCredits: 7,
  chargedCredits: 9,
}

/** 홈의 '지금 뜨는 소재'에서 고른 기사 */
export const CREATE_SOURCE: CreateSource = {
  url: 'https://n.news.naver.com/article/092/0002447470',
  domain: 'n.news.naver.com',
  title: '"구글 AI가 달라졌다"… 제미나이 성능 도약 비결은',
  importedMediaCount: 1,
  recommendedMediaCount: 4,
  estimatedCredits: 7,
  maxCredits: 9,
}

/** 소재 찾기 › 영상에서 고른 13분짜리 유튜브 영상. 분석에 45크레딧이 들었다. */
export const VIDEO_SOURCE: VideoSource = {
  title: '11월 28일(토) 최강 vs 두산 | 2026 곰들의 모임 두파민 매치 H/L [베어스티비]',
  channel: 'BEARS TV',
  durationSec: 13 * 60 + 29,
  analysisCredits: 45,
}
