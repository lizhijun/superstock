// Extended market universe data for market browser
// 合理的模拟数据,真实股票代码/名称
window.MARKET_UNIVERSE = {
  aStocks: [
    // 食品饮料
    { code: '600519', name: '贵州茅台', price: 1685.30, changePct: 0.75, volume: 28.5, turnover: 480.5, marketCap: 21180, pe: 28.5, pb: 9.2, roe: 29.8, dividend: 3.2, sector: '食品饮料', industry: '白酒', listDate: '2001-08-27', exchange: 'SH' },
    { code: '000858', name: '五粮液', price: 148.92, changePct: 1.46, volume: 15.8, turnover: 235.2, marketCap: 5780, pe: 21.2, pb: 5.8, roe: 24.5, dividend: 3.5, sector: '食品饮料', industry: '白酒', listDate: '1998-04-27', exchange: 'SZ' },
    { code: '000568', name: '泸州老窖', price: 178.45, changePct: 0.82, volume: 5.2, turnover: 92.4, marketCap: 2624, pe: 23.4, pb: 8.5, roe: 32.1, dividend: 2.8, sector: '食品饮料', industry: '白酒', listDate: '1994-05-09', exchange: 'SZ' },
    { code: '603288', name: '海天味业', price: 42.18, changePct: -1.25, volume: 3.8, turnover: 16.0, marketCap: 1955, pe: 32.5, pb: 8.2, roe: 25.2, dividend: 2.1, sector: '食品饮料', industry: '调味品', listDate: '2014-02-11', exchange: 'SH' },
    { code: '600887', name: '伊利股份', price: 28.45, changePct: 0.53, volume: 8.5, turnover: 24.2, marketCap: 1815, pe: 15.2, pb: 3.8, roe: 25.4, dividend: 3.8, sector: '食品饮料', industry: '乳品', listDate: '1996-03-12', exchange: 'SH' },
    // 电力设备/新能源
    { code: '300750', name: '宁德时代', price: 182.45, changePct: -1.77, volume: 45.2, turnover: 825.2, marketCap: 8024, pe: 22.3, pb: 4.1, roe: 18.5, dividend: 1.2, sector: '电力设备', industry: '电池', listDate: '2018-06-11', exchange: 'SZ' },
    { code: '601012', name: '隆基绿能', price: 22.48, changePct: -2.94, volume: 28.5, turnover: 64.1, marketCap: 1705, pe: 11.8, pb: 2.1, roe: 18.2, dividend: 2.4, sector: '电力设备', industry: '光伏', listDate: '2012-04-11', exchange: 'SH' },
    { code: '002594', name: '比亚迪', price: 218.65, changePct: 2.54, volume: 38.5, turnover: 842.1, marketCap: 6385, pe: 18.5, pb: 3.2, roe: 17.5, dividend: 0.8, sector: '汽车', industry: '新能源车', listDate: '2011-06-30', exchange: 'SZ' },
    { code: '300274', name: '阳光电源', price: 68.42, changePct: 3.52, volume: 15.2, turnover: 104.0, marketCap: 1012, pe: 18.4, pb: 4.5, roe: 24.5, dividend: 1.2, sector: '电力设备', industry: '逆变器', listDate: '2011-11-02', exchange: 'SZ' },
    // 半导体
    { code: '688981', name: '中芯国际', price: 48.62, changePct: 3.96, volume: 24.5, turnover: 119.1, marketCap: 3845, pe: 58.2, pb: 2.4, roe: 4.2, dividend: 0, sector: '半导体', industry: '代工', listDate: '2020-07-16', exchange: 'SH' },
    { code: '002371', name: '北方华创', price: 285.42, changePct: 4.25, volume: 8.5, turnover: 242.6, marketCap: 1515, pe: 55.4, pb: 8.2, roe: 15.8, dividend: 0.5, sector: '半导体', industry: '设备', listDate: '2010-06-02', exchange: 'SZ' },
    { code: '688008', name: '澜起科技', price: 62.45, changePct: 2.12, volume: 4.2, turnover: 26.2, marketCap: 712, pe: 68.5, pb: 4.8, roe: 7.2, dividend: 0.8, sector: '半导体', industry: '设计', listDate: '2019-07-22', exchange: 'SH' },
    { code: '603501', name: '韦尔股份', price: 98.45, changePct: 1.85, volume: 6.8, turnover: 67.0, marketCap: 1198, pe: 42.5, pb: 5.2, roe: 12.5, dividend: 0.4, sector: '半导体', industry: 'CIS', listDate: '2017-05-04', exchange: 'SH' },
    // AI/计算机
    { code: '002230', name: '科大讯飞', price: 45.28, changePct: 5.06, volume: 18.2, turnover: 82.4, marketCap: 1052, pe: 85.4, pb: 4.8, roe: 5.8, dividend: 0, sector: '计算机', industry: 'AI应用', listDate: '2008-05-12', exchange: 'SZ' },
    { code: '002415', name: '海康威视', price: 32.48, changePct: -1.37, volume: 9.5, turnover: 30.9, marketCap: 3024, pe: 18.2, pb: 3.4, roe: 22.5, dividend: 3.5, sector: '电子', industry: '安防', listDate: '2010-05-28', exchange: 'SZ' },
    { code: '300059', name: '东方财富', price: 14.52, changePct: 1.82, volume: 35.2, turnover: 51.1, marketCap: 2295, pe: 22.4, pb: 3.8, roe: 15.2, dividend: 0.4, sector: '非银金融', industry: '互金', listDate: '2010-03-19', exchange: 'SZ' },
    // 金融
    { code: '601318', name: '中国平安', price: 42.85, changePct: 1.23, volume: 32.1, turnover: 137.5, marketCap: 7820, pe: 8.5, pb: 0.9, roe: 12.5, dividend: 5.2, sector: '非银金融', industry: '保险', listDate: '2007-03-01', exchange: 'SH' },
    { code: '600036', name: '招商银行', price: 34.28, changePct: -0.64, volume: 18.5, turnover: 63.4, marketCap: 8642, pe: 5.8, pb: 0.9, roe: 16.2, dividend: 5.8, sector: '银行', industry: '股份行', listDate: '2002-04-09', exchange: 'SH' },
    { code: '601398', name: '工商银行', price: 5.82, changePct: 0.35, volume: 85.2, turnover: 49.6, marketCap: 20754, pe: 5.2, pb: 0.6, roe: 11.8, dividend: 6.2, sector: '银行', industry: '国有行', listDate: '2006-10-27', exchange: 'SH' },
    { code: '601857', name: '中国石油', price: 8.45, changePct: 0.60, volume: 55.4, turnover: 46.8, marketCap: 15470, pe: 9.2, pb: 0.8, roe: 9.5, dividend: 4.8, sector: '石油石化', industry: '油气', listDate: '2007-11-05', exchange: 'SH' },
    // 医药
    { code: '600276', name: '恒瑞医药', price: 42.15, changePct: 3.13, volume: 15.2, turnover: 64.1, marketCap: 2685, pe: 42.5, pb: 5.2, roe: 12.8, dividend: 0.5, sector: '医药生物', industry: '创新药', listDate: '2000-10-18', exchange: 'SH' },
    { code: '300760', name: '迈瑞医疗', price: 285.40, changePct: -0.99, volume: 6.8, turnover: 194.1, marketCap: 3462, pe: 32.5, pb: 7.8, roe: 28.5, dividend: 1.8, sector: '医药生物', industry: '器械', listDate: '2018-10-16', exchange: 'SZ' },
    { code: '600196', name: '复星医药', price: 24.85, changePct: 1.52, volume: 8.2, turnover: 20.4, marketCap: 662, pe: 18.5, pb: 1.2, roe: 8.5, dividend: 1.8, sector: '医药生物', industry: '综合', listDate: '1998-08-07', exchange: 'SH' },
    // 家电/消费
    { code: '000333', name: '美的集团', price: 68.42, changePct: 1.76, volume: 12.4, turnover: 84.8, marketCap: 4820, pe: 14.2, pb: 2.8, roe: 22.5, dividend: 4.2, sector: '家用电器', industry: '白电', listDate: '2013-09-18', exchange: 'SZ' },
    { code: '000651', name: '格力电器', price: 38.45, changePct: -0.75, volume: 15.2, turnover: 58.4, marketCap: 2165, pe: 8.5, pb: 1.8, roe: 24.5, dividend: 6.5, sector: '家用电器', industry: '白电', listDate: '1996-11-18', exchange: 'SZ' },
    // 矿业
    { code: '601899', name: '紫金矿业', price: 14.82, changePct: 2.63, volume: 22.8, turnover: 33.8, marketCap: 3915, pe: 15.8, pb: 2.6, roe: 18.5, dividend: 2.5, sector: '有色金属', industry: '黄金', listDate: '2008-04-25', exchange: 'SH' },
    { code: '601600', name: '中国铝业', price: 6.85, changePct: 1.33, volume: 42.5, turnover: 29.1, marketCap: 1175, pe: 12.4, pb: 1.2, roe: 9.8, dividend: 1.8, sector: '有色金属', industry: '铝', listDate: '2007-04-30', exchange: 'SH' },
    // 公用事业
    { code: '600900', name: '长江电力', price: 26.85, changePct: 0.56, volume: 8.2, turnover: 22.0, marketCap: 6572, pe: 21.5, pb: 2.8, roe: 15.8, dividend: 3.8, sector: '公用事业', industry: '水电', listDate: '2003-11-18', exchange: 'SH' },
    // 房地产
    { code: '000002', name: '万科A', price: 8.42, changePct: -2.54, volume: 48.2, turnover: 40.6, marketCap: 985, pe: -5.8, pb: 0.4, roe: -8.5, dividend: 0, sector: '房地产', industry: '住宅', listDate: '1991-01-29', exchange: 'SZ' },
    // 军工
    { code: '600760', name: '中航沈飞', price: 52.48, changePct: 4.85, volume: 12.5, turnover: 65.6, marketCap: 1025, pe: 48.5, pb: 4.2, roe: 12.5, dividend: 0.5, sector: '国防军工', industry: '航空', listDate: '1996-07-12', exchange: 'SH' },
    { code: '002179', name: '中航光电', price: 42.85, changePct: 2.18, volume: 8.5, turnover: 36.4, marketCap: 912, pe: 28.5, pb: 4.8, roe: 18.5, dividend: 1.2, sector: '国防军工', industry: '连接器', listDate: '2007-09-26', exchange: 'SZ' },
  ],
  usStocks: [
    // 科技七姐妹
    { code: 'AAPL', name: '苹果', price: 185.42, changePct: 0.69, volume: 58.2, turnover: 10790, marketCap: 28500, pe: 28.5, pb: 45.2, roe: 156.5, dividend: 0.5, sector: '科技', industry: '消费电子', listDate: '1980-12-12', exchange: 'NASDAQ' },
    { code: 'MSFT', name: '微软', price: 418.25, changePct: 0.69, volume: 22.8, turnover: 9536, marketCap: 31100, pe: 36.2, pb: 12.4, roe: 38.5, dividend: 0.7, sector: '科技', industry: '软件', listDate: '1986-03-13', exchange: 'NASDAQ' },
    { code: 'NVDA', name: '英伟达', price: 725.48, changePct: 2.62, volume: 42.5, turnover: 30833, marketCap: 17800, pe: 65.4, pb: 48.5, roe: 85.2, dividend: 0.02, sector: '半导体', industry: 'GPU', listDate: '1999-01-22', exchange: 'NASDAQ' },
    { code: 'GOOGL', name: '谷歌', price: 148.52, changePct: -0.46, volume: 28.5, turnover: 4233, marketCap: 18500, pe: 25.8, pb: 6.2, roe: 28.5, dividend: 0, sector: '科技', industry: '广告', listDate: '2004-08-19', exchange: 'NASDAQ' },
    { code: 'AMZN', name: '亚马逊', price: 172.84, changePct: 0.89, volume: 45.2, turnover: 7812, marketCap: 18000, pe: 58.5, pb: 8.5, roe: 18.5, dividend: 0, sector: '消费', industry: '电商云计算', listDate: '1997-05-15', exchange: 'NASDAQ' },
    { code: 'META', name: 'Meta', price: 485.62, changePct: 1.77, volume: 18.5, turnover: 8984, marketCap: 12400, pe: 32.4, pb: 7.8, roe: 28.5, dividend: 0.4, sector: '科技', industry: '社交', listDate: '2012-05-18', exchange: 'NASDAQ' },
    { code: 'TSLA', name: '特斯拉', price: 198.25, changePct: -2.39, volume: 95.2, turnover: 18873, marketCap: 6310, pe: 68.5, pb: 12.4, roe: 22.5, dividend: 0, sector: '汽车', industry: '电动车', listDate: '2010-06-29', exchange: 'NASDAQ' },
    // 半导体
    { code: 'AVGO', name: '博通', price: 1245.68, changePct: 1.84, volume: 3.2, turnover: 3986, marketCap: 5750, pe: 42.5, pb: 14.2, roe: 45.2, dividend: 1.6, sector: '半导体', industry: '通信芯片', listDate: '2009-08-06', exchange: 'NASDAQ' },
    { code: 'AMD', name: 'AMD', price: 178.45, changePct: 1.87, volume: 52.4, turnover: 9351, marketCap: 2880, pe: 258.5, pb: 4.8, roe: 2.5, dividend: 0, sector: '半导体', industry: 'CPU/GPU', listDate: '1972-09-27', exchange: 'NASDAQ' },
    { code: 'TSM', name: '台积电', price: 142.85, changePct: 1.53, volume: 12.5, turnover: 1786, marketCap: 7420, pe: 28.5, pb: 6.4, roe: 28.5, dividend: 1.5, sector: '半导体', industry: '代工', listDate: '1997-10-08', exchange: 'NYSE' },
    { code: 'INTC', name: '英特尔', price: 42.85, changePct: -1.52, volume: 58.5, turnover: 2507, marketCap: 1815, pe: -48.5, pb: 1.2, roe: -2.8, dividend: 1.2, sector: '半导体', industry: 'CPU', listDate: '1971-10-13', exchange: 'NASDAQ' },
    { code: 'QCOM', name: '高通', price: 158.42, changePct: 0.82, volume: 8.5, turnover: 1347, marketCap: 1770, pe: 22.4, pb: 8.5, roe: 48.5, dividend: 2.1, sector: '半导体', industry: '通信', listDate: '1991-12-11', exchange: 'NASDAQ' },
    // 中概
    { code: 'BABA', name: '阿里巴巴', price: 72.45, changePct: 2.62, volume: 18.5, turnover: 1340, marketCap: 1850, pe: 12.5, pb: 1.8, roe: 14.5, dividend: 1.0, sector: '中概股', industry: '电商', listDate: '2014-09-19', exchange: 'NYSE' },
    { code: 'PDD', name: '拼多多', price: 128.52, changePct: 3.42, volume: 8.5, turnover: 1092, marketCap: 1780, pe: 18.5, pb: 6.2, roe: 38.5, dividend: 0, sector: '中概股', industry: '电商', listDate: '2018-07-26', exchange: 'NASDAQ' },
    { code: 'JD', name: '京东', price: 25.84, changePct: 1.49, volume: 12.5, turnover: 323, marketCap: 420, pe: 11.2, pb: 1.4, roe: 12.5, dividend: 2.8, sector: '中概股', industry: '电商', listDate: '2014-05-22', exchange: 'NASDAQ' },
    { code: 'NIO', name: '蔚来', price: 5.28, changePct: -3.30, volume: 45.2, turnover: 239, marketCap: 105, pe: -8.5, pb: 2.1, roe: -45.2, dividend: 0, sector: '中概股', industry: '电动车', listDate: '2018-09-12', exchange: 'NYSE' },
    { code: 'XPEV', name: '小鹏汽车', price: 9.85, changePct: -2.18, volume: 18.5, turnover: 182, marketCap: 85, pe: -5.2, pb: 1.8, roe: -28.5, dividend: 0, sector: '中概股', industry: '电动车', listDate: '2020-08-27', exchange: 'NYSE' },
    { code: 'LI', name: '理想汽车', price: 32.85, changePct: -1.85, volume: 8.5, turnover: 279, marketCap: 345, pe: 28.5, pb: 3.2, roe: 18.5, dividend: 0, sector: '中概股', industry: '电动车', listDate: '2020-07-30', exchange: 'NASDAQ' },
    { code: 'BIDU', name: '百度', price: 98.42, changePct: 0.82, volume: 3.2, turnover: 315, marketCap: 345, pe: 12.4, pb: 1.2, roe: 10.5, dividend: 0, sector: '中概股', industry: '搜索', listDate: '2005-08-05', exchange: 'NASDAQ' },
    { code: 'NTES', name: '网易', price: 102.85, changePct: 1.22, volume: 2.5, turnover: 257, marketCap: 655, pe: 15.2, pb: 2.8, roe: 18.5, dividend: 2.5, sector: '中概股', industry: '游戏', listDate: '2000-06-30', exchange: 'NASDAQ' },
    // 金融
    { code: 'JPM', name: '摩根大通', price: 192.45, changePct: 0.85, volume: 8.5, turnover: 1636, marketCap: 5520, pe: 11.5, pb: 1.8, roe: 16.5, dividend: 2.2, sector: '金融', industry: '银行', listDate: '1969-12-31', exchange: 'NYSE' },
    { code: 'V', name: 'Visa', price: 278.42, changePct: 0.35, volume: 4.2, turnover: 1169, marketCap: 5680, pe: 32.5, pb: 13.8, roe: 45.2, dividend: 0.8, sector: '金融', industry: '支付', listDate: '2008-03-19', exchange: 'NYSE' },
    { code: 'MA', name: '万事达', price: 468.25, changePct: 0.52, volume: 2.5, turnover: 1170, marketCap: 4380, pe: 38.5, pb: 62.5, roe: 168.5, dividend: 0.6, sector: '金融', industry: '支付', listDate: '2006-05-25', exchange: 'NYSE' },
    // 消费
    { code: 'KO', name: '可口可乐', price: 62.45, changePct: 0.25, volume: 15.2, turnover: 949, marketCap: 2695, pe: 24.5, pb: 10.2, roe: 42.5, dividend: 3.2, sector: '消费', industry: '饮料', listDate: '1919-09-05', exchange: 'NYSE' },
    { code: 'PEP', name: '百事', price: 172.85, changePct: 0.42, volume: 5.2, turnover: 899, marketCap: 2380, pe: 26.8, pb: 12.5, roe: 48.5, dividend: 2.8, sector: '消费', industry: '饮料', listDate: '1970-10-01', exchange: 'NASDAQ' },
    { code: 'MCD', name: '麦当劳', price: 285.42, changePct: -0.35, volume: 2.8, turnover: 799, marketCap: 2080, pe: 24.5, pb: -10.2, roe: -98.5, dividend: 2.4, sector: '消费', industry: '餐饮', listDate: '1965-04-21', exchange: 'NYSE' },
    // 医药
    { code: 'LLY', name: '礼来', price: 758.42, changePct: 1.85, volume: 3.5, turnover: 2654, marketCap: 7200, pe: 98.5, pb: 58.5, roe: 68.5, dividend: 0.7, sector: '医药', industry: '创新药', listDate: '1952-07-21', exchange: 'NYSE' },
    { code: 'JNJ', name: '强生', price: 158.42, changePct: 0.32, volume: 8.5, turnover: 1347, marketCap: 3820, pe: 28.5, pb: 5.8, roe: 23.5, dividend: 3.1, sector: '医药', industry: '综合', listDate: '1944-09-25', exchange: 'NYSE' },
    { code: 'UNH', name: '联合健康', price: 492.85, changePct: -0.82, volume: 3.2, turnover: 1577, marketCap: 4580, pe: 22.5, pb: 5.8, roe: 26.5, dividend: 1.5, sector: '医药', industry: '保险', listDate: '1984-10-17', exchange: 'NYSE' },
    // 传媒/娱乐
    { code: 'NFLX', name: '奈飞', price: 615.82, changePct: 0.90, volume: 3.8, turnover: 2340, marketCap: 2680, pe: 48.2, pb: 12.5, roe: 24.5, dividend: 0, sector: '传媒', industry: '流媒体', listDate: '2002-05-23', exchange: 'NASDAQ' },
    { code: 'DIS', name: '迪士尼', price: 112.85, changePct: 0.45, volume: 12.5, turnover: 1411, marketCap: 2075, pe: 68.5, pb: 2.1, roe: 3.2, dividend: 0.4, sector: '传媒', industry: '娱乐', listDate: '1962-11-12', exchange: 'NYSE' },
    // 能源
    { code: 'XOM', name: '埃克森美孚', price: 108.42, changePct: 1.25, volume: 15.2, turnover: 1648, marketCap: 4320, pe: 12.5, pb: 2.1, roe: 18.5, dividend: 3.4, sector: '能源', industry: '油气', listDate: '1920-09-15', exchange: 'NYSE' },
  ]
};

// 增加更多板块定义
window.ALL_SECTORS_A = ['全部','食品饮料','电力设备','汽车','半导体','计算机','电子','非银金融','银行','医药生物','家用电器','有色金属','公用事业','房地产','国防军工','石油石化'];
window.ALL_SECTORS_US = ['全部','科技','半导体','中概股','金融','消费','医药','传媒','汽车','能源'];
