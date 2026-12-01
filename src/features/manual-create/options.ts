import type { Delegation } from '@/lib/experiment/manual'

/* 2026-12-01 쇼더스 유튜브 영상 경로의 '자동으로 만들기' 창에 있던 선택지와 문구를 옮겨 왔다. */

export const DELEGATIONS: readonly {
  value: Delegation
  label: string
  steps: string
  description: string
}[] = [
  {
    value: 'full_auto',
    label: '끝까지 자동',
    steps: '구간 분석 → 후보 고르기·마감 → 영상',
    description: '고른 후보를 바로 영상으로 만들어요',
  },
  {
    value: 'confirm_first',
    label: '만들기 전에 확인',
    steps: '구간 분석 → 후보 고르기·마감 → 확인 → 영상',
    description: '고른 후보와 마감을 보고 영상으로 만들어요',
  },
]

export type AspectRatio = '9:16_padded' | '9:16_fill' | '16:9_padded' | '16:9_fill' | 'original'

export const ASPECT_RATIOS: readonly { value: AspectRatio; label: string; hint: string }[] = [
  { value: '9:16_padded', label: '9:16', hint: '여백 포함' },
  { value: '9:16_fill', label: '9:16', hint: '꽉 채움' },
  { value: '16:9_padded', label: '16:9', hint: '여백 포함' },
  { value: '16:9_fill', label: '16:9', hint: '꽉 채움' },
  { value: 'original', label: '원본', hint: '그대로' },
]

export type SubtitleMode = 'auto' | 'on' | 'off'

export const SUBTITLE_MODES: readonly { value: SubtitleMode; label: string }[] = [
  { value: 'auto', label: '자동' },
  { value: 'on', label: '켜기' },
  { value: 'off', label: '끄기' },
]

export type TitleStrength = 'weak' | 'normal' | 'strong'

export const TITLE_STRENGTHS: readonly { value: TitleStrength; label: string }[] = [
  { value: 'weak', label: '약하게' },
  { value: 'normal', label: '보통' },
  { value: 'strong', label: '강하게' },
]

export const TEMPLATE_FONT = '템플릿 기본'

export const FONTS: readonly string[] = [
  TEMPLATE_FONT,
  'NanumGothic',
  'NanumMyeongjo',
  'NanumBarunGothic',
  'NanumSquareRound',
  'Nanum Pen Script',
  'Black Han Sans',
  'Do Hyeon',
  'Jua',
  'Gothic A1',
  'Noto Sans CJK KR',
  'Dela Gothic One',
  'Zen Kaku Gothic New',
  'Zen Kaku Gothic New Black',
  'M PLUS 1p Black',
  'BIZ UDPGothic',
  'Rounded Mplus 1c Bold',
  'Rounded Mplus 1c Black',
  'Zen Maru Gothic Black',
  'Kiwi Maru Medium',
  'Yusei Magic',
  'Klee One SemiBold',
  'Shippori Mincho B1 ExtraBold',
  'Anton',
  'Archivo Black',
  'Barlow Condensed',
  'Big Shoulders Display',
  'DM Sans',
  'Figtree',
  'Instrument Serif',
  'Bebas Neue',
  'Lato',
  'Inter',
  'JetBrains Mono',
  'League Gothic',
  'Libre Baskerville',
  'Libre Franklin',
  'Montserrat',
  'Oswald',
  'Outfit',
  'Playfair Display',
  'Poppins',
  'Roboto Flex',
  'Space Grotesk',
  'Space Mono',
  'Noto Sans TC',
  'M PLUS 1p',
  'Pretendard',
  'Pretendard Black',
  'Pretendard SemiBold',
  'Noto Serif KR',
  'Bagel Fat One',
  'Gaegu',
]
