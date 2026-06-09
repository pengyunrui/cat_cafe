/* ============================================
   数据文件 - 喵屿空间咖啡馆
   包含：猫咪信息、服务项目、时间段等静态数据
   ============================================ */

const CatCafeData = {
  /* 猫咪数据 - 店里的猫咪列表 */
  cats: [
    {
      id: 1,
      name: "奶油",
      breed: "英短银渐层",
      age: 2,
      gender: "公",
      color: "银灰色",
      personality: "温顺粘人",
      description: "性格温顺，喜欢在人身边蹭来蹭去，是店里的团宠。",
      image: "img/英短银渐层.png",
      available: true,
      featured: true
    },
    {
      id: 2,
      name: "团子",
      breed: "美短虎斑",
      age: 1,
      gender: "母",
      color: "棕虎斑",
      personality: "活泼好动",
      description: "精力充沛，喜欢追逐逗猫棒，是运动健将。",
      image: "img/美短虎斑.png",
      available: true,
      featured: true
    },
    {
      id: 3,
      name: "煤球",
      breed: "英短纯黑",
      age: 3,
      gender: "公",
      color: "纯黑",
      personality: "安静沉稳",
      description: "虽然看起来严肃，但其实很温柔，喜欢晒太阳。",
      image: "img/英短纯黑.png",
      available: true,
      featured: false
    },
    {
      id: 4,
      name: "棉花糖",
      breed: "布偶猫",
      age: 2,
      gender: "母",
      color: "海豹色",
      personality: "软萌甜美",
      description: "颜值担当，性格超级好，是店里的招牌猫咪。",
      image: "img/布偶猫.png",
      available: true,
      featured: true
    },
    {
      id: 5,
      name: "小橘",
      breed: "中华田园猫",
      age: 1,
      gender: "公",
      color: "橘色",
      personality: "贪吃可爱",
      description: "超级爱吃，有时候会偷吃客人的零食。",
      image: "img/中华田园猫.png",
      available: true,
      featured: false
    },
    {
      id: 6,
      name: "雪球",
      breed: "挪威森林猫",
      age: 4,
      gender: "母",
      color: "白色",
      personality: "高贵优雅",
      description: "体型较大，毛发浓密，喜欢居高临下。",
      image: "img/挪威森林猫.png",
      available: false,
      featured: false
    },
    {
      id: 7,
      name: "麻薯",
      breed: "缅因猫",
      age: 3,
      gender: "公",
      color: "棕虎斑",
      personality: "友好亲人",
      description: "虽然体型大但性格像狗狗，喜欢和人互动。",
      image: "img/缅因猫.png",
      available: true,
      featured: false
    },
    {
      id: 8,
      name: "皮蛋",
      breed: "英短蓝猫",
      age: 2,
      gender: "公",
      color: "蓝灰色",
      personality: "傲娇呆萌",
      description: "有时候很高冷，有时候又超级粘人。",
      image: "img/英短蓝猫.png",
      available: true,
      featured: true
    }
  ],

  /* 服务项目数据 - 饮品、零食等商品 */
  services: [
    {
      id: 1,
      category: "饮品",
      name: "拿铁咖啡",
      price: 28,
      description: "香浓拿铁，搭配猫咪拉花",
      image: "img/拿铁咖啡.png",
      popular: true
    },
    {
      id: 2,
      category: "饮品",
      name: "猫咪奶茶",
      price: 25,
      description: "甜蜜奶茶，顶部有猫爪形状奶泡",
      image: "img/猫咪奶茶.png",
      popular: true
    },
    {
      id: 3,
      category: "饮品",
      name: "鲜榨果汁",
      price: 22,
      description: "新鲜水果鲜榨，健康美味",
      image: "img/鲜榨果汁.png",
      popular: false
    },
    {
      id: 4,
      category: "零食",
      name: "猫爪曲奇",
      price: 18,
      description: "可爱猫爪形状的曲奇饼",
      image: "img/猫爪曲奇.png",
      popular: true
    },
    {
      id: 5,
      category: "零食",
      name: "猫咪布丁",
      price: 15,
      description: "嫩滑布丁，入口即化",
      image: "img/猫咪布丁.png",
      popular: false
    },
    {
      id: 6,
      category: "零食",
      name: "猫咪造型巧克力",
      price: 20,
      description: "有趣又好吃的猫粮造型巧克力",
      image: "img/猫咪造型巧克力.png",
      popular: false
    },
  ],

  /* 可预约时间段 - 营业时间设置 */
  timeSlots: [
    { id: 1, time: "10:00", label: "上午场" },
    { id: 2, time: "11:00", label: "上午场" },
    { id: 3, time: "12:00", label: "中午场" },
    { id: 4, time: "13:00", label: "中午场" },
    { id: 5, time: "14:00", label: "下午场" },
    { id: 6, time: "15:00", label: "下午场" },
    { id: 7, time: "16:00", label: "下午场" },
    { id: 8, time: "17:00", label: "傍晚场" },
    { id: 9, time: "18:00", label: "傍晚场" },
    { id: 10, time: "19:00", label: "晚间场" },
    { id: 11, time: "20:00", label: "晚间场" }
  ],

  /* 用户评价数据 - 展示顾客评价 */
  testimonials: [
    {
      id: 1,
      text: "环境超级温馨，猫咪都很亲人！奶油太可爱了，躺在我腿上就不愿意起来了～",
      author: "小美",
      avatar: "../img/喵屿空间.png",
      date: "2024-01-20",
      type: "praise"
    },
    {
      id: 2,
      text: "周末和闺蜜一起来撸猫，咖啡也很好喝！团子超级活泼，追着逗猫棒跑了好久。",
      author: "晓晓",
      avatar: "../img/喵屿空间.png",
      date: "2024-01-18",
      type: "suggestion"
    },
    {
      id: 3,
      text: "棉花糖太美了！颜值超高，性格也超好。强烈推荐！",
      author: "阿杰",
      avatar: "../img/喵屿空间.png",
      date: "2024-01-15",
      type: "praise"
    },
    {
      id: 4,
      text: "第一次来就被萌化了！店员都很nice，还会主动介绍每只猫咪的性格。",
      author: "小陈",
      avatar: "../img/喵屿空间.png",
      date: "2024-01-10",
      type: "other"
    }
  ],

  prices: {
    basePrice: 58,
    perCat: 20,
    perHour: 30,
    deposit: 100
  },

  shopInfo: {
    name: "喵屿空间",
    phone: "888-8888-8888",
    address: "喵星喵咪城市星光大道",
    businessHours: "10:00 - 20:00",
    wechat: "miaoyukongjian",
    email: "hello@miaoyu.com",
    environmentImages: [
      "img/店铺环境1.png",
      "img/店铺环境2.png",
      "img/店铺环境3.png",
      "img/店铺环境4.png"
    ],
    addressImage: "img/地址.png"
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CatCafeData;
}
