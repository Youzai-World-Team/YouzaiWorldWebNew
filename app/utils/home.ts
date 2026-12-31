import type {FeatureSlide, TeamMember, WorldInfo} from '~/types'

export const worlds: WorldInfo[] = [
    {
        id: 'survival',
        title: '生存世界',
        subtitle: '跑图、种田与盖家',
        mainImage: 'https://assets.mcyzw.top/images/worlds/survival.webp',
        sideImage: 'https://assets.mcyzw.top/images/worlds/survival.webp',
        desc: '在主世界采集和安家，到下界、末地和各地的遗迹探险。',
        features: [
            '探索 Better Nether 和 Better End 扩展后的地形',
            '用农夫乐事和森罗物语的作物与厨具开一间厨房',
            '用悠哉地图记下路线，用传送锚点往返据点',
        ],
    },
    {
        id: 'creative',
        title: '创造世界',
        subtitle: '搭建与测试',
        mainImage: 'https://assets.mcyzw.top/images/worlds/creative.webp',
        sideImage: 'https://assets.mcyzw.top/images/worlds/creative.webp',
        desc: '用创造模式试搭建筑、测试红石电路或机械动力装置。',
        features: [
            '背包与生存世界分开保存',
            '能否进入和操作以游戏内权限为准',
        ],
    },
    {
        id: 'building',
        title: '建筑世界',
        subtitle: '专注建筑与布景',
        mainImage: 'https://assets.mcyzw.top/images/worlds/building.webp',
        sideImage: 'https://assets.mcyzw.top/images/worlds/building.webp',
        desc: '适合规划街区、搭建主题建筑或布置室内场景。',
        features: [
            '可用 Macaw 系列的屋顶、窗户、桥梁和家具丰富设计',
            '能否进入和编辑以游戏内权限为准',
        ],
    },
]

export const featureSlides: FeatureSlide[] = [
    {
        image: 'https://assets.mcyzw.top/images/background_9.webp',
        title: '遗迹与异世界',
        description: '用结构罗盘寻找遗迹，走进暮色森林，探索 Better Nether 和 Better End 扩展的下界与末地。',
    },
    {
        image: 'https://assets.mcyzw.top/images/background_8.webp',
        title: '游玩指引手册',
        description: '按 L 打开指引手册。从原版生存到机械动力、农夫乐事和暮色森林，选一条路线追踪，并领取沿途奖励。',
    },
    {
        image: 'https://assets.mcyzw.top/images/background_10.webp',
        title: '悠哉地图',
        description: '按 M 打开全屏地图，标记基地、矿洞和探索目标。选中路径点后，可以在游戏里跟着方向提示走。',
    },
    {
        image: 'https://assets.mcyzw.top/images/background_11.webp',
        title: '传送锚点',
        description: '激活并命名传送锚点，把家和常去的据点存起来。出门时带上传送石或卷轴，在野外也能打开锚点列表。',
    },
    {
        image: 'https://assets.mcyzw.top/images/feature/img_3.webp',
        title: '机械动力',
        description: '从水车、齿轮和传动轴起步，用传送带和机械臂搭起自己的生产线。',
    },
    {
        image: 'https://assets.mcyzw.top/images/feature/img_5.webp',
        title: '种植与料理',
        description: '用 Croptopia 丰富农田，再用农夫乐事和森罗物语的厨具把收成做成一桌菜。',
    },
    {
        image: 'https://assets.mcyzw.top/images/worlds/building.webp',
        title: '建筑与装饰',
        description: '用 Macaw 系列的门窗、屋顶、桥梁、灯具和家具，把据点布置成想住下来的地方。',
    },
    {
        image: 'https://assets.mcyzw.top/images/feature/img_7.webp',
        title: '精妙背包',
        description: '为旅行准备可升级的背包，按需要增加容量或装上功能升级。',
    },
    {
        image: 'https://assets.mcyzw.top/images/feature/img_10.webp',
        title: '游戏内相机',
        description: '用 Camerapture 拍下旅途和合照，把照片挂在家里的墙上。',
    },
]

export const team: TeamMember[] = [
    {
        name: 'zxaBinbin',
        avatar: 'https://assets.mcyzw.top/images/team/zxaBinbin.webp',
        roles: [{label: '★服主★'}],
        duty: '服务器的主要维护者，负责功能实现和服务器运营',
        bio: '逆风方向适合坠机',
        links: [
            {title: 'Xbox 个人主页', icon: 'https://assets.mcyzw.top/images/xbox.svg', url: 'https://launch.minecraft.net/profile/zxaBinbin'},
            {title: '哔哩哔哩 个人空间', icon: 'https://assets.mcyzw.top/images/bilibili.svg', url: 'https://space.bilibili.com/1939997417'},
            {title: 'Github 个人主页', icon: 'https://assets.mcyzw.top/images/github.svg', url: 'https://github.com/zxaBinbina'},
        ],
    },
    {
        name: 'ress2338396',
        avatar: 'https://assets.mcyzw.top/images/team/ress2338396.webp',
        roles: [{label: '★运维★'}],
        duty: '负责服务器的正常运行和资源维护',
        bio: '我再也不玩抽象了',
        links: [
            {title: 'Xbox 个人主页', icon: 'https://assets.mcyzw.top/images/xbox.svg', url: 'https://launch.minecraft.net/profile/ress2338396'},
            {title: '哔哩哔哩 个人空间', icon: 'https://assets.mcyzw.top/images/bilibili.svg', url: 'https://space.bilibili.com/494565117'},
            {title: 'Github 个人主页', icon: 'https://assets.mcyzw.top/images/github.svg', url: 'https://github.com/JessDaodao'},
            {title: 'NameMC 个人页', icon: 'https://assets.mcyzw.top/images/namemc.svg', url: 'https://namemc.com/profile/ress2338396'},
        ],
    },
    {
        name: 'GrantedCar81239',
        avatar: 'https://assets.mcyzw.top/images/team/grantedCar81239.webp',
        roles: [{label: '★管理★'}, {label: '已离线', danger: true}],
        duty: '负责服务器的建设和指令',
        bio: '呼吸脚步律动不停',
        links: [
            {
                title: 'Xbox 个人主页',
                icon: 'https://assets.mcyzw.top/images/xbox.svg',
                url: 'https://launch.minecraft.net/profile/GrantedCar81239'
            },
            {title: '哔哩哔哩 个人空间', icon: 'https://assets.mcyzw.top/images/bilibili.svg', url: 'https://space.bilibili.com/2007531381'},
        ],
    },
    {
        name: 'Maskviva',
        avatar: 'https://assets.mcyzw.top/images/team/maskviva.webp',
        roles: [{label: '★开发★'}],
        duty: '负责服务器的 MOD 开发、玩法开发及维护',
        links: [
            {title: '个人网站', icon: 'https://assets.mcyzw.top/images/home.svg', url: 'https://www.maskviva.xyz'},
            {title: '哔哩哔哩 个人空间', icon: 'https://assets.mcyzw.top/images/bilibili.svg', url: 'https://space.bilibili.com/520912096'},
            {title: 'Github 个人主页', icon: 'https://assets.mcyzw.top/images/github.svg', url: 'https://github.com/Maskviva'},
        ],
    },
]

export const strengths = [
    {
        image: 'https://assets.mcyzw.top/images/strength_1.webp',
        alt: '真的纯公益',
        title: '公益',
        desc: '没有 VIP 特权<br>唯一的收入只有赞助',
        link: '/donate',
        linkText: '▷ 赞助我们'
    },
    {
        image: 'https://assets.mcyzw.top/images/strength_2.webp',
        alt: '',
        title: '运行状态',
        desc: '查看服务器是否在线、当前在线人数和历史可用性',
        link: '/status',
        linkText: '▷ 查看状态'
    },
    {
        image: 'https://assets.mcyzw.top/images/strength_3.webp',
        alt: '没有神权行为',
        title: '友善',
        desc: '友善的玩家和管理<br>没有神权行为',
        link: '/banlist',
        linkText: '▷ 查看玩家处罚'
    },
    {
        image: 'https://assets.mcyzw.top/images/strength_4.webp',
        alt: '版本更新',
        title: '客户端版本',
        desc: '查看当前游戏版本和整合包入口',
        link: '/#version',
        linkText: '▷ 查看版本信息'
    },
    {
        image: 'https://assets.mcyzw.top/images/strength_5.webp',
        alt: '允许生电',
        title: '生电',
        desc: '允许在服务器内建造生电机器<br>但禁止建造以崩服为目的机器'
    },
]
