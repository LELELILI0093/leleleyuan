/* =========================================================
 * 趣味游乐场 · 作品总清单（以后上新只需改这一个文件！）
 *
 * 上新 3 步：
 * 1. 新建文件夹放入作品的 index.html（例如：horoscope/index.html）
 * 2. 把封面图放进 covers/ 文件夹（例如：covers/horoscope.jpg）
 * 3. 在下方数组里复制一段 {...} 粘贴到想显示的位置并改好信息即可
 *
 * 字段说明：
 * - type: "test"（性格测试）或 "game"（互动游戏）
 * - slug: 作品文件夹名（不含斜杠）
 * - title: 标题
 * - desc: 一句话简介
 * - meta: 底部简短信息（题数、结局数、时长等）
 * - cover: 封面图路径（留空则自动显示占位色块）
 * - featured: true 表示该分类下以大图置顶展示（每个分类建议最多设 1 个）
 * - hidden: true 表示暂时隐藏不下架，想重新显示删掉这行即可
 * ========================================================= */

window.HUB_CONFIG = {
  brand: "趣味游乐场",
  subtitle: "免登录 · 打开即玩",
  footerNote: "测完可保存专属海报"
};

window.CATALOG = [
  {
    type: "test",
    slug: "vinyl",
    title: "你的灵魂是一张什么专辑",
    desc: "8 道深夜直觉调频题，匹配 6 张独立黑胶母盘，可现场试听 6 种独立编曲。",
    meta: "8 题 · 6 种编曲 · 可保存海报",
    cover: "covers/vinyl.jpg",
    featured: true
  },
  {
    type: "test",
    slug: "love",
    title: "你属于哪一系的恋爱精神状态",
    desc: "男女双轨 20 题人格诊断，解锁 12 种恋爱原型、灵魂 CP 与双人合拍度。",
    meta: "20 题 · 12 结局 · 约 2 分钟",
    cover: "covers/love.jpg"
  },
  {
    type: "test",
    slug: "palace",
    title: "穿越回宫斗剧，你能活过第几集",
    desc: "18 道现代灵魂闯后宫的离谱情境题，生成 12 种结局与朱砂印章判决书。",
    meta: "18 题 · 12 结局 · 国潮插画",
    cover: "covers/palace.jpg"
  },
  {
    type: "test",
    slug: "cat",
    title: "你的灵魂是一只什么猫",
    desc: "10 道日常直觉题，解锁 6 种专属手绘猫格、四维指标与《猫猫领养证》海报。",
    meta: "10 题 · 6 种猫格 · 可保存海报",
    cover: "covers/cat.jpg"
  },
  {
    type: "game",
    slug: "chat",
    title: "相亲与暧昧聊天生存模拟器",
    desc: "双手机视角 10 位奇葩对象，含朋友圈搜证、2.5 秒撤回与 53 种离谱结局。",
    meta: "10 位对象 · 53 结局 · 微信拟真",
    cover: "covers/chat.jpg",
    featured: true
  },
  {
    type: "game",
    slug: "work",
    title: "打工人 30 天发疯生存模拟器",
    desc: "30 天职场肉鸽生存，平衡理智、存款、摸鱼值与老板忍耐度，收集摸鱼道具。",
    meta: "30 天肉鸽 · 12 结局 · 配图事件",
    cover: "covers/work.jpg"
  },
  {
    type: "test",
    slug: "konbini",
    title: "你其实是一件什么便利店商品",
    desc: "8 道深夜扫码直觉题，打印你的专属《便利店人格小票》、情绪成分表与凑单搭子。",
    meta: "8 题 · 6 款商品 · 扫码音效",
    cover: "covers/konbini.jpg"
  },
  {
    type: "game",
    slug: "nightmatch",
    title: "宵了个夜 · 深夜大排档三消",
    desc: "叠层盲盒 7 格三消大挑战，第 1 关开胃热身，第 2 关地狱大排档自带三大救命道具。",
    meta: "3 大关卡 · 12 种夜宵 · 上头三消",
    cover: "covers/nightmatch.jpg"
  }
];
