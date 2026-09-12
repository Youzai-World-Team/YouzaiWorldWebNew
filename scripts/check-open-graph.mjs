import assert from 'node:assert/strict'
import {readFileSync, readdirSync, realpathSync} from 'node:fs'
import {createRequire, stripTypeScriptTypes} from 'node:module'
import {join, resolve} from 'node:path'
import {fileURLToPath, pathToFileURL} from 'node:url'
import {computed, effectScope, nextTick, reactive, ref, toValue} from 'vue'
import {babelParse, compileScript, compileTemplate, parse} from 'vue/compiler-sfc'

const root = fileURLToPath(new URL('../', import.meta.url))
assert.equal(realpathSync(process.cwd()), realpathSync(root), '请在 YouzaiWorldWebNew 目录运行检查。')

// 使用 Nuxt 已安装的 Unhead；不启动 Nuxt、HTTP 服务或构建流程。
const require = createRequire(import.meta.url)
const nuxtRequire = createRequire(require.resolve('nuxt/package.json'))
const load = name => import(pathToFileURL(nuxtRequire.resolve(name)).href)
const {createHeadCore, useHead} = await load('@unhead/vue')
const {createHead, renderSSRHead} = await load('@unhead/vue/server')
const read = path => readFileSync(join(root, path), 'utf8')
const ast = source => babelParse(source, {sourceType: 'module', plugins: ['typescript']}).program.body

function executable(source) {
  for (const node of ast(source).reverse()) {
    if (node.type === 'ImportDeclaration') source = source.slice(0, node.start) + source.slice(node.end)
  }
  return stripTypeScriptTypes(source.replace(/^export /gm, '').replaceAll('import.meta.client', 'false'))
}

const makeSeo = new Function('toValue', 'useRoute', 'useHead',
  `${executable(read('app/composables/usePageSeo.ts'))}\nreturn usePageSeo`)
const seoFor = (route, head) => makeSeo(toValue, () => route, input => useHead(input, {head}))

const required = ['og:title', 'og:description', 'og:image', 'og:url', 'og:type']
async function checkHead(head, expectedUrl) {
  const tags = await head.resolveTags()
  const {headTags, bodyTags, bodyTagsOpen} = await renderSSRHead(head)
  const meta = {}
  for (const property of [...required, 'og:image:width', 'og:image:height', 'og:image:type', 'og:image:alt']) {
    const matches = tags.filter(tag => tag.tag === 'meta' && tag.props.property === property)
    assert.equal(matches.length, 1, `${property} 必须且只能出现一次。`)
    assert.ok(headTags.includes(`property="${property}"`), `${property} 必须输出到 head。`)
    assert.ok(!`${bodyTags}${bodyTagsOpen}`.includes(`property="${property}"`))
    meta[property] = String(matches[0].props.content)
  }
  const titleTags = tags.filter(tag => tag.tag === 'title')
  const descriptionTags = tags.filter(tag => tag.tag === 'meta' && tag.props.name === 'description')
  assert.equal(titleTags.length, 1)
  assert.equal(descriptionTags.length, 1)
  assert.ok(Array.from(meta['og:title']).length > 0 && Array.from(meta['og:title']).length <= 30)
  assert.ok(Array.from(meta['og:description']).length > 0 && Array.from(meta['og:description']).length <= 60)
  assert.equal(meta['og:url'], expectedUrl)
  assert.equal(meta['og:type'], 'website')
  assert.equal(meta['og:image'], 'https://assets.mcyzw.top/images/logocircle.webp')
  assert.equal(meta['og:image:width'], '1024')
  assert.equal(meta['og:image:height'], '1024')
  assert.equal(meta['og:image:type'], 'image/webp')
  assert.equal(new URL(meta['og:image']).origin, 'https://assets.mcyzw.top')
  for (const [itemprop, content] of [
    ['name', titleTags[0].textContent],
    ['image', meta['og:image']],
    ['description', descriptionTags[0].props.content],
  ]) {
    const matches = tags.filter(tag => tag.tag === 'meta' && tag.props.itemprop === itemprop)
    assert.equal(matches.length, 1, `QQ itemprop="${itemprop}" 必须且只能出现一次。`)
    assert.equal(matches[0].props.content, content, `QQ ${itemprop} 应复用页面元信息。`)
    assert.ok(headTags.includes(`itemprop="${itemprop}"`), `QQ ${itemprop} 必须输出到 head。`)
    assert.ok(!`${bodyTags}${bodyTagsOpen}`.includes(`itemprop="${itemprop}"`))
    if (itemprop === 'description') assert.equal(matches[0], descriptionTags[0], 'QQ 与 SEO 共用同一个 description 标签。')
  }
  return {meta, title: titleTags[0].textContent, description: String(descriptionTags[0].props.content)}
}

const files = readdirSync(join(root, 'app'), {recursive: true})
  .filter(file => file.endsWith('.vue')).map(file => file.replaceAll('\\', '/')).sort()
const pages = []
let errorScript
for (const file of files) {
  const filename = join(root, 'app', file)
  const {descriptor, errors} = parse(readFileSync(filename, 'utf8'), {filename})
  assert.deepEqual(errors, [], file)
  const script = descriptor.script || descriptor.scriptSetup ? compileScript(descriptor, {id: file}) : null
  if (descriptor.template) {
    for (const ssr of [false, true]) {
      const result = compileTemplate({
        source: descriptor.template.content, filename, id: file, ssr,
        ssrCssVars: descriptor.cssVars,
        compilerOptions: {bindingMetadata: script?.bindings, expressionPlugins: ['typescript']},
      })
      assert.deepEqual(result.errors, [], `${file} (${ssr ? 'SSR' : 'client'})`)
    }
  }
  if (file === 'error.vue') errorScript = descriptor.scriptSetup.content
  if (!file.startsWith('pages/')) continue
  const source = descriptor.scriptSetup.content
  const calls = ast(source).filter(node => node.type === 'ExpressionStatement'
    && node.expression.type === 'CallExpression' && node.expression.callee.name === 'usePageSeo')
  assert.equal(calls.length, 1, `${file} 必须在 setup 中调用一次 usePageSeo。`)
  const call = calls[0].expression
  const invoke = new Function('usePageSeo', `return ${source.slice(call.start, call.end)}`)
  const path = file === 'pages/index.vue' ? '/' : `/${file.slice('pages/'.length, -4)}`
  const head = createHead()
  head.push({title: '悠哉世界 - Youzai World'})
  invoke(seoFor({fullPath: path}, head))
  const result = await checkHead(head, `https://mcyzw.top${path}`)
  assert.equal(result.title, call.arguments[0].value, `${file} 应复用原页面标题。`)
  assert.equal(result.description, call.arguments[1].value)
  assert.equal(result.meta['og:title'], result.title)
  assert.equal(result.meta['og:description'], result.description)
  pages.push({path, invoke, title: result.title, image: result.meta['og:image']})
  console.log(`PASS SSR Open Graph + QQ ${path}`)
}
assert.ok(pages.length > 0)
assert.ok(errorScript, '缺少全局错误页。')

const setupError = new Function('computed', 'defineProps', 'usePageSeo', executable(errorScript))
for (const statusCode of [400, 401, 403, 404, 408, 429, 500, 502, 503, 504, 418, 599]) {
  const head = createHead()
  setupError(computed, () => ({error: {statusCode}}), seoFor({fullPath: '/missing-page'}, head))
  const result = await checkHead(head, 'https://mcyzw.top/missing-page')
  assert.ok(result.meta['og:title'].startsWith(`${statusCode} `))
}
console.log('PASS 全局错误页：12 种状态码')

// document 仅用于选择 Unhead 客户端逻辑；无需 DOM、浏览器或网络。
const clientHead = createHeadCore({document: {}})
const route = reactive({fullPath: '/'})
const title = ref('主页 - Youzai World')
const description = ref('欢迎来到悠哉世界。')
const scope = effectScope()
const entry = scope.run(() => seoFor(route, clientHead)(title, description))
await checkHead(clientHead, 'https://mcyzw.top/')
for (const [fullPath, url] of [
  ['/status?region=cn&check=1', 'https://mcyzw.top/status?region=cn&check=1'],
  ['/tutorials/quick_play_guide?from=wechat#section1', 'https://mcyzw.top/tutorials/quick_play_guide?from=wechat'],
  ['/?keyword=%E6%82%A0%E5%93%89%23&from=singlemessage#join', 'https://mcyzw.top/?keyword=%E6%82%A0%E5%93%89%23&from=singlemessage'],
]) {
  route.fullPath = fullPath
  title.value = '服务器状态监控 - Youzai World'
  description.value = '查看服务器最新运行状态。'
  await nextTick()
  const result = await checkHead(clientHead, url)
  assert.equal(result.meta['og:title'], title.value)
  assert.equal(result.meta['og:description'], description.value)
}
title.value = '游'.repeat(29) + '🌍世界'
description.value = '玩'.repeat(59) + '🌍冒险'
await nextTick()
const limited = await checkHead(clientHead, 'https://mcyzw.top/?keyword=%E6%82%A0%E5%93%89%23&from=singlemessage')
assert.equal(limited.meta['og:title'], '游'.repeat(29) + '🌍')
assert.equal(limited.meta['og:description'], '玩'.repeat(59) + '🌍')
assert.equal(limited.title, title.value)
assert.equal(limited.description, description.value)
scope.stop()
entry.dispose()
assert.ok(!(await clientHead.resolveTags()).some(tag => required.includes(tag.props.property)))
assert.ok(!(await clientHead.resolveTags()).some(tag => tag.props.itemprop))

let previousPage
for (const page of pages) {
  route.fullPath = page.path
  const pageScope = effectScope()
  const pageEntry = pageScope.run(() => page.invoke(seoFor(route, clientHead)))
  // 新旧页面的 head 条目同时存在时，也只应保留当前页面的 OG 和 QQ 标签。
  await nextTick()
  assert.equal((await checkHead(clientHead, `https://mcyzw.top${page.path}`)).title, page.title)
  if (previousPage) {
    previousPage.scope.stop()
    previousPage.entry.dispose()
    assert.equal((await checkHead(clientHead, `https://mcyzw.top${page.path}`)).title, page.title)
  }
  previousPage = {scope: pageScope, entry: pageEntry}
}
previousPage.scope.stop()
previousPage.entry.dispose()
assert.ok(!(await clientHead.resolveTags()).some(tag => tag.props.itemprop))
const errorProps = reactive({error: {statusCode: 404}})
route.fullPath = '/missing-page'
const errorScope = effectScope()
errorScope.run(() => setupError(computed, () => errorProps, seoFor(route, clientHead)))
errorProps.error.statusCode = 503
await nextTick()
const changedError = await checkHead(clientHead, 'https://mcyzw.top/missing-page')
assert.equal(changedError.meta['og:title'], '503 服务暂时不可用 - Youzai World')
errorScope.stop()
console.log('PASS Open Graph / QQ 客户端更新、查询参数、锚点、字符限制、页面切换去重与清理')

for (const image of new Set(pages.map(page => page.image))) {
  const imagePath = resolve(root, '../YouzaiWorldWebAssets/public', new URL(image).pathname.slice(1))
  const webp = readFileSync(imagePath)
  assert.ok(webp.length < 2_000_000, '分享封面必须小于 2 MB。')
  assert.equal(webp.toString('ascii', 0, 4), 'RIFF')
  assert.equal(webp.toString('ascii', 8, 12), 'WEBP')
  assert.equal(webp.readUInt32LE(4) + 8, webp.length)
  // 现有网站图标采用扩展 WebP，VP8X 画布尺寸使用 24 位小端整数，存储值为尺寸减一。
  assert.equal(webp.toString('ascii', 12, 16), 'VP8X')
  assert.equal(webp.readUIntLE(24, 3) + 1, 1024)
  assert.equal(webp.readUIntLE(27, 3) + 1, 1024)
  console.log(`PASS 现有网站 icon：1024×1024 WebP，${webp.length} 字节`)
}
console.log(`全部通过：${files.length} 个 Vue 文件静态检查，${pages.length} 个路由及全局错误页的 Open Graph / QQ 外链卡片元信息验证。`)
