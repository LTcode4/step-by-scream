import type { QualityTier } from 'src/game/quality';
import type { LandmarkKind } from 'components/landmarkArts';

const zh = {
  meta: {
    title: '步步驚魂 Step by Scream',
    description: '提著燈爬上 萬聖節的螺旋無限樓梯',
  },
  common: {
    home: '回首頁',
    start: '開始遊戲',
    switchLang: 'EN',
  },
  notify: {
    newContent: '網頁有新的內容，重新整理取得新版本',
    reload: '重新整理',
  },
  home: {
    unsupported: '此瀏覽器不支援 WebGL2，請更新系統或改用其他瀏覽器',
    tagline: '提著燈，一步一步往上爬…',
  },
  character: {
    eyebrow: 'CHOOSE YOUR HERO',
    title: '選擇角色',
    boy: '男生',
    girl: '女生',
    go: '出發',
    pick: '請選擇角色',
    back: '‹ 返回',
  },
  game: {
    loading: '載入中…',
    tapToStart: '點擊開始',
    jump: '跳躍',
    tutorial: '教學',
    tutorialMode: '教學模式',
    qualityLowered: (tier: string) => `偵測到效能不足，已自動降低畫質（${tier}）`,
    tiers: { high: '高', mid: '中', low: '低' } as Record<QualityTier, string>,
    webglError: '此裝置無法啟動 3D 繪圖（需要 WebGL2），請更新瀏覽器後再試。',
  },
  tutorial: {
    skip: '略過 ›',
    steps: {
      tap: '上爬一階',
      swipeUp: '快速上樓',
      swipeDown: '倒退下樓',
      pumpkin: '南瓜燈來了',
      ghost: '勿碰',
      rules: '其一為零，遊戲結束',
      score: '計分',
    } as Record<string, string>,
    jumpNow: '快按跳',
    ghostGone: '幽靈消失，快通過',
    grabCandy: '快撿糖果',
    perStep: '每一階',
    candy: '糖果',
    points: (n: number) => `+${n} 分`,
    ready: '準備好了嗎',
  },
  result: {
    lanternOut: '提燈熄滅了…',
    scared: '被嚇壞了！',
    ranks: ['步步驚魂之王', '午夜捉鬼達人', '勇敢的夜行者', '提燈小探險家', '膽小的南瓜頭'],
    stats: {
      steps: '爬了幾階',
      candies: '糖果',
      ghosts: '通過幽靈',
      pumpkins: '閃過南瓜燈',
      time: '遊玩時間',
    },
    retry: '再玩一次',
    moreGames: '更多遊戲',
    share: '分享',
    shareScore: (score: number) => `我在步步驚魂拿到 ${score} 分！`,
    shareRank: (rank: string) => `👻 稱號：${rank}`,
    shareLandmark: (name: string, steps: number) =>
      `🏅 達成高度成就：爬到${name}的高度（${steps} 階）`,
    shareSteps: (steps: number) => `🎃 一路爬了 ${steps} 階`,
    shareInvite: '歡迎一起來玩，看你能爬多高 🦇',
    awesome: '太厲害了',
  },
  landmark: {
    before: '您已到達',
    after: '高度',
    places: {
      burj: { name: '杜拜 哈里發塔', prefix: '世界第一高建築：' },
      skytree: { name: '東京晴空塔' },
      taipei101: { name: '台北101' },
      eiffel: { name: '巴黎 艾菲爾鐵塔' },
      pyramid: { name: '埃及 胡夫金字塔' },
      liberty: { name: '紐約 自由女神像' },
      pisa: { name: '義大利 比薩斜塔' },
    } as Record<LandmarkKind, { name: string; prefix?: string }>,
  },
  rotate: '請轉成直的玩',
  notFound: '迷路了…這一層樓梯不存在',
};

export type Messages = typeof zh;
export default zh;
