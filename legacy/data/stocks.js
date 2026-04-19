// Mock stock data - 真实股票名但数字是编的
window.STOCK_DATA = {
  // A股指数
  aIndices: [
    { code: '000001', name: '上证指数', price: 3287.42, change: 18.64, changePct: 0.57, volume: '4285亿', points: [3250, 3258, 3245, 3260, 3272, 3268, 3280, 3285, 3290, 3287] },
    { code: '399001', name: '深证成指', price: 10842.18, change: -32.15, changePct: -0.30, volume: '5120亿', points: [10880, 10870, 10860, 10845, 10850, 10855, 10840, 10830, 10845, 10842] },
    { code: '399006', name: '创业板指', price: 2184.56, change: 24.82, changePct: 1.15, volume: '2340亿', points: [2160, 2155, 2165, 2170, 2175, 2178, 2180, 2182, 2186, 2184] },
    { code: '000300', name: '沪深300', price: 3842.91, change: 12.45, changePct: 0.32, volume: '2850亿', points: [3830, 3828, 3835, 3840, 3838, 3842, 3845, 3843, 3844, 3842] },
  ],
  // 美股指数
  usIndices: [
    { code: 'DJI', name: '道琼斯', price: 38654.42, change: 125.69, changePct: 0.33, volume: '$12.4B', points: [38500, 38520, 38540, 38560, 38580, 38600, 38620, 38640, 38650, 38654] },
    { code: 'IXIC', name: '纳斯达克', price: 15628.95, change: 89.45, changePct: 0.58, volume: '$18.2B', points: [15540, 15560, 15580, 15590, 15600, 15610, 15620, 15625, 15630, 15628] },
    { code: 'SPX', name: '标普500', price: 4954.28, change: 22.16, changePct: 0.45, volume: '$8.9B', points: [4932, 4935, 4940, 4945, 4948, 4950, 4952, 4954, 4955, 4954] },
    { code: 'RUT', name: '罗素2000', price: 1984.52, change: -8.34, changePct: -0.42, volume: '$3.2B', points: [1995, 1992, 1990, 1988, 1986, 1985, 1984, 1983, 1985, 1984] },
  ],
  // A股个股
  aStocks: [
    { code: '600519', name: '贵州茅台', price: 1685.30, change: 12.50, changePct: 0.75, volume: '28.5亿', marketCap: '21180亿', pe: 28.5, pb: 9.2, sector: '食品饮料', star: true },
    { code: '300750', name: '宁德时代', price: 182.45, change: -3.28, changePct: -1.77, volume: '45.2亿', marketCap: '8024亿', pe: 22.3, pb: 4.1, sector: '电力设备', star: true },
    { code: '000858', name: '五粮液', price: 148.92, change: 2.14, changePct: 1.46, volume: '15.8亿', marketCap: '5780亿', pe: 21.2, pb: 5.8, sector: '食品饮料', star: true },
    { code: '601318', name: '中国平安', price: 42.85, change: 0.52, changePct: 1.23, volume: '32.1亿', marketCap: '7820亿', pe: 8.5, pb: 0.9, sector: '非银金融', star: false },
    { code: '000333', name: '美的集团', price: 68.42, change: 1.18, changePct: 1.76, volume: '12.4亿', marketCap: '4820亿', pe: 14.2, pb: 2.8, sector: '家用电器', star: true },
    { code: '002594', name: '比亚迪', price: 218.65, change: 5.42, changePct: 2.54, volume: '38.5亿', marketCap: '6385亿', pe: 18.5, pb: 3.2, sector: '汽车', star: true },
    { code: '601899', name: '紫金矿业', price: 14.82, change: 0.38, changePct: 2.63, volume: '22.8亿', marketCap: '3915亿', pe: 15.8, pb: 2.6, sector: '有色金属', star: false },
    { code: '600036', name: '招商银行', price: 34.28, change: -0.22, changePct: -0.64, volume: '18.5亿', marketCap: '8642亿', pe: 5.8, pb: 0.9, sector: '银行', star: false },
    { code: '600900', name: '长江电力', price: 26.85, change: 0.15, changePct: 0.56, volume: '8.2亿', marketCap: '6572亿', pe: 21.5, pb: 2.8, sector: '公用事业', star: false },
    { code: '002415', name: '海康威视', price: 32.48, change: -0.45, changePct: -1.37, volume: '9.5亿', marketCap: '3024亿', pe: 18.2, pb: 3.4, sector: '电子', star: false },
    { code: '600276', name: '恒瑞医药', price: 42.15, change: 1.28, changePct: 3.13, volume: '15.2亿', marketCap: '2685亿', pe: 42.5, pb: 5.2, sector: '医药生物', star: false },
    { code: '300760', name: '迈瑞医疗', price: 285.40, change: -2.85, changePct: -0.99, volume: '6.8亿', marketCap: '3462亿', pe: 32.5, pb: 7.8, sector: '医药生物', star: false },
    { code: '688981', name: '中芯国际', price: 48.62, change: 1.85, changePct: 3.96, volume: '24.5亿', marketCap: '3845亿', pe: 58.2, pb: 2.4, sector: '半导体', star: true },
    { code: '002230', name: '科大讯飞', price: 45.28, change: 2.18, changePct: 5.06, volume: '18.2亿', marketCap: '1052亿', pe: 85.4, pb: 4.8, sector: '计算机', star: true },
    { code: '601012', name: '隆基绿能', price: 22.48, change: -0.68, changePct: -2.94, volume: '28.5亿', marketCap: '1705亿', pe: 11.8, pb: 2.1, sector: '电力设备', star: false },
  ],
  // 美股个股
  usStocks: [
    { code: 'AAPL', name: '苹果', price: 185.42, change: 1.28, changePct: 0.69, volume: '58.2M', marketCap: '$2.85T', pe: 28.5, pb: 45.2, sector: '科技', star: true },
    { code: 'NVDA', name: '英伟达', price: 725.48, change: 18.52, changePct: 2.62, volume: '42.5M', marketCap: '$1.78T', pe: 65.4, pb: 48.5, sector: '半导体', star: true },
    { code: 'MSFT', name: '微软', price: 418.25, change: 2.85, changePct: 0.69, volume: '22.8M', marketCap: '$3.11T', pe: 36.2, pb: 12.4, sector: '科技', star: true },
    { code: 'GOOGL', name: '谷歌', price: 148.52, change: -0.68, changePct: -0.46, volume: '28.5M', marketCap: '$1.85T', pe: 25.8, pb: 6.2, sector: '科技', star: true },
    { code: 'AMZN', name: '亚马逊', price: 172.84, change: 1.52, changePct: 0.89, volume: '45.2M', marketCap: '$1.80T', pe: 58.5, pb: 8.5, sector: '消费', star: false },
    { code: 'META', name: 'Meta', price: 485.62, change: 8.45, changePct: 1.77, volume: '18.5M', marketCap: '$1.24T', pe: 32.4, pb: 7.8, sector: '科技', star: true },
    { code: 'TSLA', name: '特斯拉', price: 198.25, change: -4.85, changePct: -2.39, volume: '95.2M', marketCap: '$631B', pe: 68.5, pb: 12.4, sector: '汽车', star: true },
    { code: 'AVGO', name: '博通', price: 1245.68, change: 22.45, changePct: 1.84, volume: '3.2M', marketCap: '$575B', pe: 42.5, pb: 14.2, sector: '半导体', star: false },
    { code: 'BABA', name: '阿里巴巴', price: 72.45, change: 1.85, changePct: 2.62, volume: '18.5M', marketCap: '$185B', pe: 12.5, pb: 1.8, sector: '中概股', star: true },
    { code: 'PDD', name: '拼多多', price: 128.52, change: 4.25, changePct: 3.42, volume: '8.5M', marketCap: '$178B', pe: 18.5, pb: 6.2, sector: '中概股', star: true },
    { code: 'JD', name: '京东', price: 25.84, change: 0.38, changePct: 1.49, volume: '12.5M', marketCap: '$42B', pe: 11.2, pb: 1.4, sector: '中概股', star: false },
    { code: 'NIO', name: '蔚来', price: 5.28, change: -0.18, changePct: -3.30, volume: '45.2M', marketCap: '$10.5B', pe: -8.5, pb: 2.1, sector: '中概股', star: false },
    { code: 'NFLX', name: '奈飞', price: 615.82, change: 5.48, changePct: 0.90, volume: '3.8M', marketCap: '$268B', pe: 48.2, pb: 12.5, sector: '传媒', star: false },
    { code: 'AMD', name: 'AMD', price: 178.45, change: 3.28, changePct: 1.87, volume: '52.4M', marketCap: '$288B', pe: 258.5, pb: 4.8, sector: '半导体', star: true },
    { code: 'TSM', name: '台积电', price: 142.85, change: 2.15, changePct: 1.53, volume: '12.5M', marketCap: '$742B', pe: 28.5, pb: 6.4, sector: '半导体', star: false },
  ],
  // 板块数据 - A股
  aSectors: [
    { name: '半导体', changePct: 3.85, count: 142, marketCap: '3.85万亿' },
    { name: '人工智能', changePct: 2.94, count: 85, marketCap: '1.82万亿' },
    { name: '食品饮料', changePct: 0.82, count: 92, marketCap: '5.24万亿' },
    { name: '医药生物', changePct: 1.28, count: 458, marketCap: '6.85万亿' },
    { name: '电力设备', changePct: -1.45, count: 285, marketCap: '4.52万亿' },
    { name: '汽车', changePct: 2.18, count: 248, marketCap: '3.28万亿' },
    { name: '电子', changePct: -0.85, count: 385, marketCap: '4.85万亿' },
    { name: '计算机', changePct: 1.95, count: 342, marketCap: '2.64万亿' },
    { name: '银行', changePct: -0.42, count: 42, marketCap: '12.85万亿' },
    { name: '非银金融', changePct: 0.68, count: 85, marketCap: '5.48万亿' },
    { name: '有色金属', changePct: 1.52, count: 185, marketCap: '2.85万亿' },
    { name: '化工', changePct: -0.28, count: 428, marketCap: '3.45万亿' },
    { name: '机械设备', changePct: 0.85, count: 524, marketCap: '2.45万亿' },
    { name: '房地产', changePct: -1.85, count: 148, marketCap: '1.85万亿' },
    { name: '家用电器', changePct: 1.18, count: 85, marketCap: '1.92万亿' },
    { name: '传媒', changePct: 2.45, count: 142, marketCap: '1.28万亿' },
    { name: '新能源', changePct: -0.95, count: 185, marketCap: '3.52万亿' },
    { name: '军工', changePct: 1.72, count: 92, marketCap: '1.45万亿' },
  ],
  // 用户合集 (像 Spotify 播放列表)
  collections: [
    { id: 'c1', name: 'AI 核心资产', emoji: '🤖', color: 'violet', count: 12, desc: '人工智能全产业链', stocks: ['NVDA', 'MSFT', 'GOOGL', '002230', '688981'] },
    { id: 'c2', name: '新能源车链', emoji: '⚡', color: 'teal', count: 18, desc: '电池、整车、零部件', stocks: ['TSLA', '002594', '300750', 'NIO'] },
    { id: 'c3', name: '半导体设备', emoji: '🔬', color: 'amber', count: 15, desc: '设备+材料+代工', stocks: ['NVDA', 'AVGO', 'TSM', '688981', 'AMD'] },
    { id: 'c4', name: '消费白马', emoji: '🥂', color: 'rose', count: 20, desc: '食品饮料+家电龙头', stocks: ['600519', '000858', '000333'] },
    { id: 'c5', name: '中概互联', emoji: '🐉', color: 'blue', count: 10, desc: '港美中概股', stocks: ['BABA', 'PDD', 'JD'] },
    { id: 'c6', name: '高股息组合', emoji: '💰', color: 'yellow', count: 8, desc: '高分红稳健型', stocks: ['600036', '600900', '601318'] },
  ],
  // 新闻
  news: [
    { time: '14:28', tag: '宏观', title: '央行开展4500亿元MLF操作 中标利率持平', source: '财联社', hot: true },
    { time: '14:15', tag: '个股', title: '英伟达盘前涨超3% 分析师上调目标价至950美元', source: 'Bloomberg', hot: true },
    { time: '13:52', tag: '行业', title: '半导体板块午后爆发 中芯国际涨近4%', source: '新浪财经', hot: false },
    { time: '13:38', tag: '公告', title: '贵州茅台拟10派276.24元 创上市以来新高', source: '上交所', hot: true },
    { time: '13:15', tag: '海外', title: '美联储官员暗示年内降息次数或少于预期', source: 'Reuters', hot: false },
    { time: '12:45', tag: '行业', title: '新能源车销量数据超预期 比亚迪领跑', source: '乘联会', hot: false },
    { time: '11:30', tag: '个股', title: '宁德时代回应固态电池进展:仍在研发阶段', source: '证券时报', hot: false },
    { time: '10:52', tag: '市场', title: '北向资金午间净买入28.5亿元 贵州茅台获加仓', source: 'Wind', hot: false },
  ],
  // 资金流
  capitalFlow: {
    northbound: { total: 128.5, buy: 485.2, sell: 356.7, top: [
      { name: '贵州茅台', flow: 12.8 },
      { name: '宁德时代', flow: 8.5 },
      { name: '比亚迪', flow: 6.2 },
      { name: '招商银行', flow: -4.2 },
    ]},
    main: { total: -42.8, inflow: 285.4, outflow: 328.2, top: [
      { name: '中芯国际', flow: 15.4 },
      { name: '科大讯飞', flow: 12.8 },
      { name: '比亚迪', flow: 8.5 },
      { name: '宁德时代', flow: -18.5 },
    ]}
  }
};
