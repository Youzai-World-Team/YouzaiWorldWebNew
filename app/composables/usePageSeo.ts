import {toValue, type MaybeRefOrGetter} from 'vue'
import {useRoute, useSeoMeta} from '#imports'

const SITE_URL = 'https://mcyzw.top'
const SHARE_IMAGE = 'https://assets.mcyzw.top/images/logocircle.webp'

export function usePageSeo(
  title: MaybeRefOrGetter<string>,
  description: MaybeRefOrGetter<string>,
) {
  const route = useRoute()

  // 在 SSR / 预渲染时输出到 head，客户端导航后继续响应页面内容和路由变化。
  return useSeoMeta({
    title: () => toValue(title),
    description: () => toValue(description),
    ogTitle: () => Array.from(toValue(title)).slice(0, 30).join(''),
    ogDescription: () => Array.from(toValue(description)).slice(0, 60).join(''),
    ogImage: SHARE_IMAGE,
    ogImageWidth: 1024,
    ogImageHeight: 1024,
    ogImageType: 'image/webp',
    ogImageAlt: '悠哉世界 - Youzai World',
    // 保留查询参数；锚点不会发送给服务端，去掉它以保持 SSR 与客户端一致。
    ogUrl: () => `${SITE_URL}${route.fullPath.split('#')[0]}`,
    ogType: 'website',
  })
}
