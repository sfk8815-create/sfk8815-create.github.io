import { useI18n } from './index'
import { HOME, type HomeCopy } from './home'

/** 当前语言的首页品牌文案 */
export function useHome(): HomeCopy {
  const { locale } = useI18n()
  return HOME[locale]
}
