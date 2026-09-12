import {toValue, type MaybeRefOrGetter} from 'vue'
import {useHead, useRoute} from '#imports'

const SITE_URL = 'https://mcyzw.top'
const SHARE_IMAGE = 'https://assets.mcyzw.top/images/logocircle.webp'

export function usePageSeo(
  title: MaybeRefOrGetter<string>,
  description: MaybeRefOrGetter<string>,
) {
  const route = useRoute()

  // 在 SSR / 预渲染时输出到 head，客户端导航后继续响应页面内容和路由变化。
  return useHead(() => {
    const pageTitle = toValue(title)
    const pageDescription = toValue(description)

    return {
      title: pageTitle,
      meta: [
        // QQ 外链卡片读取 itemprop；显式 key 避免页面切换时产生重复标签。
        {key: 'qq-share-name', itemprop: 'name', content: pageTitle},
        {key: 'qq-share-image', itemprop: 'image', content: SHARE_IMAGE},
        {name: 'description', itemprop: 'description', content: pageDescription},
        {property: 'og:title', content: Array.from(pageTitle).slice(0, 30).join('')},
        {property: 'og:description', content: Array.from(pageDescription).slice(0, 60).join('')},
        {property: 'og:image', content: SHARE_IMAGE},
        {property: 'og:image:width', content: '1024'},
        {property: 'og:image:height', content: '1024'},
        {property: 'og:image:type', content: 'image/webp'},
        {property: 'og:image:alt', content: '悠哉世界 - Youzai World'},
        // 保留查询参数；锚点不会发送给服务端，去掉它以保持 SSR 与客户端一致。
        {property: 'og:url', content: `${SITE_URL}${route.fullPath.split('#')[0]}`},
        {property: 'og:type', content: 'website'},
      ],
    }
  })
}
