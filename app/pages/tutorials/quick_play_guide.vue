<script setup lang="ts">
import Breadcrumbs from '~/components/ui/Breadcrumbs.vue'
import PageHero from '~/components/ui/PageHero.vue'
import { usePageSeo } from '~/composables/usePageSeo'
import { gameServer } from '~/utils/site'

usePageSeo(
  '快速游玩指南 - Youzai World',
  '安装悠哉世界的 Java 版整合包，完成服务器注册，并学习切换世界、追踪指引路线和使用传送锚点。',
)

const toc = [
  { id: 'section1', label: '安装客户端' },
  { id: 'section2', label: '加入服务器与登录' },
  { id: 'section3-1', label: '进入生存世界' },
  { id: 'guide-book', label: '跟着指引手册游玩' },
  { id: 'section3-5', label: '地图、锚点与组队传送' },
  { id: 'section3-4', label: '冒险等级、邮件与重生' },
  { id: 'troubleshooting', label: '遇到问题' },
]
</script>

<template>
  <div>
    <PageHero title="快速游玩指南" subtitle="Quick Play Guide" />
    <br><br>

    <Breadcrumbs
      :items="[{ label: '主页', to: '/' }, { label: '教程中心', to: '/tutorial' }, { label: '快速游玩指南' }]"
    />

    <div class="tutorial-container">
      <aside class="tutorial-sidebar">
        <nav aria-label="快速游玩指南目录">
          <ul class="tutorial-nav">
            <li v-for="{ id, label } in toc" :key="id">
              <a :href="'#' + id">{{ label }}</a>
            </li>
          </ul>
        </nav>
      </aside>

      <article class="tutorial-content">
        <section id="section1" class="tutorial-section">
          <h2>安装客户端</h2>
          <p>悠哉世界使用 <strong>Minecraft Java {{ gameServer.version }}（{{ gameServer.loader }}）</strong>。请使用服务器整合包和匹配的 YouzaiWorldCore。</p>
          <ol>
            <li>到<NuxtLink to="/download#download-packs" class="internal-link">下载中心</NuxtLink>选择完整版或最小版。电脑配置较低可以先试最小版。</li>
            <li>用 PCL 2 或 HMCL 将下载的整合包导入为独立实例。按照<NuxtLink to="/download#download-guide" class="internal-link">图文安装步骤</NuxtLink>检查 Core 是否已安装，缺少或版本不符时在该实例里安装匹配的 Core。</li>
            <li>在启动器中选中刚导入的实例并启动。若启动器要求手动选择 Java，请使用 Java {{ gameServer.java }}。</li>
          </ol>
        </section>

        <section id="section2" class="tutorial-section">
          <h2>加入服务器与登录</h2>
          <ol>
            <li>在游戏标题页点击「加入服务器」。如果你使用原版标题界面，打开「多人游戏」，添加服务器 <code>{{ gameServer.host }}</code>。</li>
            <li>第一次加入会弹出注册界面，按照提示设置服务器密码。如果界面要求验证邮箱，填写收到的验证码后继续注册。</li>
            <li>以后每次连接时在弹出的登录界面输入服务器密码。已绑定邮箱的玩家忘记密码时，可在登录界面通过绑定邮箱重置。</li>
          </ol>
        </section>

        <section id="section3-1" class="tutorial-section">
          <h2>进入生存世界</h2>
          <p>登录后按 <kbd>Shift</kbd> + <kbd>F</kbd> 打开主菜单，选择「切换世界」。如果你还不在生存世界，选择「生存世界」并确认。实际可进入的世界以菜单为准。</p>
          <p>各世界池分别保存背包、原版经验、位置和重生点。切换世界后会使用目标世界池的存档，回到原世界池时会恢复那里的物品和进度。</p>
        </section>

        <section id="guide-book" class="tutorial-section">
          <h2>跟着指引手册游玩</h2>
          <ol>
            <li>默认按 <kbd>L</kbd> 打开「游玩指引手册」。第一次玩可以先沿原版生存路线推进，熟悉后再切换机械动力、农夫乐事、暮色森林等路线。</li>
            <li>点开节点查看完成条件，选择追踪后可以在游戏界面查看进展。查配方时，可以在物品栏旁使用 JEI 搜索物品。</li>
            <li>完成节点时经验会自动发放。手册里有红点时，打开相应节点领取物品、原版等级或限时效果。</li>
          </ol>
        </section>

        <section id="section3-5" class="tutorial-section">
          <h2>地图、锚点与组队传送</h2>

          <h3>用悠哉地图记路</h3>
          <p>按 <kbd>M</kbd> 打开全屏地图、<kbd>H</kbd> 切换小地图。到达想记下的位置后按 <kbd>N</kbd> 新建路径点，或在地图上右键选点。按 <kbd>U</kbd> 管理路径点，也可以从列表中选择地点开始导航。</p>

          <h3>用传送锚点往返</h3>
          <p>右键未激活的传送锚点并命名，之后右键已激活的锚点即可从列表选目的地。生存模式下，同维度传送消耗 1 级原版经验，跨维度消耗 2 级，目的地受世界池规则限制。</p>
          <p>离开锚点后，长按右键使用传送石或传送卷轴约 5 秒，也能打开列表。返回卷轴则会寻找当前维度内最近的已激活锚点。</p>

          <h3>和朋友会合</h3>
          <p>输入 <code>/tpa &lt;玩家名&gt;</code> 请求传送到对方身边。对方可在 60 秒内通过屏幕上方的提示按 <kbd>Y</kbd> 同意，或按 <kbd>N</kbd> 拒绝。</p>
        </section>

        <section id="section3-4" class="tutorial-section">
          <h2>冒险等级、邮件与重生</h2>
          <ul>
            <li><strong>冒险等级。</strong>挖掘、放置方块和完成进度都会积累冒险经验。每提升 10 级获得 1 个属性点，在主菜单的「冒险等级」里可以提升生命上限、挖掘速度等属性。</li>
            <li><strong>邮件与称号。</strong>在主菜单的「邮件」查看服务器通知和可领取的附件，在「称号」里选择要佩戴的称号。</li>
            <li><strong>死亡后。</strong>打开悠哉地图可以在「死亡点」分组找回位置。携带守护之心可以在触发时消耗一个以保留物品。如果死亡界面提供「原地重生」，也可以消耗 2 级原版经验在原地复活并保留物品。</li>
          </ul>
        </section>

        <section id="troubleshooting" class="tutorial-section">
          <h2>遇到问题</h2>
          <ul>
            <li>提示版本或模组不匹配时，先确认启动的是服务器整合包实例，再根据客户端更新提示更换 Core。若下载项失效或版本仍不匹配，可到<NuxtLink to="/#join-qqqun" class="internal-link">官方 QQ 群</NuxtLink>获取当前安装包。</li>
            <li>快捷键没有反应时，检查「选项 → 控制」中的按键绑定，并先退出聊天或其他输入界面。</li>
            <li>无法连接时，可以先查看<NuxtLink to="/status" class="internal-link">服务器状态</NuxtLink>。需要求助时，附上客户端版本和完整报错。</li>
          </ul>
        </section>
      </article>
    </div>
  </div>
</template>
