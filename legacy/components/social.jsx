// Social feed components for detail page

function SentimentGauge({ score, bullish, bearish, neutral }) {
  const circumference = 2 * Math.PI * 50;
  const offset = circumference - (score / 10) * circumference;
  const color = score >= 7 ? 'var(--up)' : score >= 4 ? 'oklch(0.75 0.15 75)' : 'var(--down)';
  return (
    <div className="sentiment-gauge">
      <svg width="120" height="120" style={{ position: 'absolute', transform: 'rotate(-90deg)' }}>
        <circle cx="60" cy="60" r="50" fill="none" stroke="var(--bg-sunken)" strokeWidth="10"/>
        <circle cx="60" cy="60" r="50" fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}/>
      </svg>
      <div style={{ textAlign: 'center', position: 'relative' }}>
        <div className="sentiment-score" style={{ color }}>{score.toFixed(1)}</div>
        <div className="sentiment-score-label">情绪分</div>
      </div>
    </div>
  );
}

function SocialSentiment({ stock }) {
  const s = window.SOCIAL_DATA.sentiment[stock.code];
  if (!s) return null;
  const trend = window.SOCIAL_DATA.mentionTrend[stock.code];
  return (
    <div className="sentiment-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>社媒情绪聚合</div>
          <div className="text-3 text-xs" style={{marginTop: 2}}>综合 X、Reddit、雪球、StockTwits 的讨论分析 · 过去 24 小时</div>
        </div>
        <div className="tab-strip">
          <button className="active">24H</button>
          <button>7D</button>
          <button>30D</button>
        </div>
      </div>

      <div className="sentiment-hero">
        <SentimentGauge score={s.trendScore} bullish={s.bullish} bearish={s.bearish} neutral={s.neutral}/>
        <div className="sentiment-bars">
          <div className="sentiment-bar-row">
            <span className="up">看多</span>
            <div className="sentiment-bar-bg"><div className="sentiment-bar-fill" style={{ width: `${s.bullish}%`, background: 'var(--up)' }}/></div>
            <span className="sentiment-value up">{s.bullish}%</span>
          </div>
          <div className="sentiment-bar-row">
            <span className="down">看空</span>
            <div className="sentiment-bar-bg"><div className="sentiment-bar-fill" style={{ width: `${s.bearish}%`, background: 'var(--down)' }}/></div>
            <span className="sentiment-value down">{s.bearish}%</span>
          </div>
          <div className="sentiment-bar-row">
            <span className="text-3">中性</span>
            <div className="sentiment-bar-bg"><div className="sentiment-bar-fill" style={{ width: `${s.neutral}%`, background: 'var(--text-4)' }}/></div>
            <span className="sentiment-value text-3">{s.neutral}%</span>
          </div>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat-box">
          <div className="stat-label">24H 讨论量</div>
          <div className="stat-value">{s.mentions.toLocaleString()}</div>
          <div className={`stat-sub ${upDn(s.mentionChange)}`}>{fmtPct(s.mentionChange)} vs 昨日</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">热度排名</div>
          <div className="stat-value">#3</div>
          <div className="stat-sub text-3">全市场</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">KOL 净观点</div>
          <div className="stat-value up">+12</div>
          <div className="stat-sub text-3">看多 - 看空</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">讨论趋势</div>
          <div style={{ height: 36, marginTop: 6 }}>
            <Spark points={trend || [1,2,3,4,5]} color="var(--up)" width={160} height={36}/>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrendingTopics({ stock }) {
  const topics = window.SOCIAL_DATA.trendingTopics[stock.code] || [];
  return (
    <div className="card">
      <div className="card-head">
        <div className="card-title">热门话题</div>
        <span className="text-3 text-xs">按讨论量排序</span>
      </div>
      <div className="card-body">
        <div className="topic-chips">
          {topics.map((t, i) => (
            <div key={t} className={`topic-chip ${i < 2 ? 'hot' : ''}`}>
              {i < 2 && '🔥 '}{t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Tweet({ t }) {
  const colors = ['oklch(0.60 0.18 28)', 'oklch(0.60 0.15 230)', 'oklch(0.60 0.18 300)', 'oklch(0.58 0.15 150)', 'oklch(0.65 0.15 75)'];
  const color = colors[t.author.charCodeAt(0) % colors.length];
  const initials = t.author.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const sentBg = t.sentiment === 'bullish' ? 'up-bg' : t.sentiment === 'bearish' ? 'down-bg' : '';

  return (
    <div className="tweet">
      <div className="tweet-head">
        <div className="tweet-avatar" style={{ background: color }}>{initials}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="tweet-author-row">
            <span className="tweet-author">{t.author}</span>
            {t.verified && <span className="verify-badge">✓</span>}
            <span className="tweet-handle">{t.handle}</span>
            <span className="tweet-meta">
              <span className="dot">·</span>
              <span>{t.time}</span>
              <span className="dot">·</span>
              <span>{t.followers} 粉丝</span>
            </span>
          </div>
        </div>
        <span className={`tweet-sentiment ${sentBg}`}>
          {t.sentiment === 'bullish' ? '看多' : t.sentiment === 'bearish' ? '看空' : '中性'}
        </span>
      </div>
      <div className="tweet-text">{t.text}</div>
      <div className="tweet-stats">
        <span className="tweet-stat">💬 {t.replies.toLocaleString()}</span>
        <span className="tweet-stat">🔁 {t.retweets.toLocaleString()}</span>
        <span className="tweet-stat">❤ {t.likes.toLocaleString()}</span>
      </div>
    </div>
  );
}

function RedditPost({ p }) {
  const sentBadge = p.sentiment === 'bullish' ? '📈 看多' : p.sentiment === 'bearish' ? '📉 看空' : '〰️ 中性';
  return (
    <div className="reddit-post">
      <div className="reddit-votes">
        <div className="upvote">▲</div>
        <div className="count">{p.upvotes >= 1000 ? (p.upvotes/1000).toFixed(1)+'k' : p.upvotes}</div>
        <div className="upvote" style={{ transform: 'rotate(180deg)' }}>▲</div>
      </div>
      <div className="reddit-main">
        <div className="reddit-meta">
          <span className="reddit-sub">{p.subreddit}</span>
          <span>·</span>
          <span>{p.author}</span>
          <span>·</span>
          <span>{p.time}</span>
          <span className="reddit-flair">{p.flair}</span>
          <span className={`tweet-sentiment ${p.sentiment === 'bullish' ? 'up-bg' : p.sentiment === 'bearish' ? 'down-bg' : ''}`}
            style={{ marginLeft: 'auto' }}>{sentBadge}</span>
        </div>
        <div className="reddit-title">{p.title}</div>
        <div className="reddit-preview">{p.preview}</div>
        <div className="reddit-footer">
          <span>💬 {p.comments.toLocaleString()} 评论</span>
          <span>🔗 分享</span>
          <span>⭐ 收藏</span>
        </div>
      </div>
    </div>
  );
}

function SocialFeed({ stock }) {
  const [source, setSource] = React.useState('all');
  const [filter, setFilter] = React.useState('all');

  const tweets = window.SOCIAL_DATA.tweets[stock.code] || [];
  const posts = window.SOCIAL_DATA.reddit[stock.code] || [];

  const filterBy = (items) => filter === 'all' ? items : items.filter(i => i.sentiment === filter);

  const showTweets = source === 'all' || source === 'x';
  const showReddit = source === 'all' || source === 'reddit';

  return (
    <div>
      <div className="source-tabs">
        <button className={`source-tab ${source === 'all' ? 'active' : ''}`} onClick={() => setSource('all')}>
          全部 <span className="count">{tweets.length + posts.length}</span>
        </button>
        <button className={`source-tab ${source === 'x' ? 'active' : ''}`} onClick={() => setSource('x')}>
          𝕏 / Twitter <span className="count">{tweets.length}</span>
        </button>
        <button className={`source-tab ${source === 'reddit' ? 'active' : ''}`} onClick={() => setSource('reddit')}>
          Reddit <span className="count">{posts.length}</span>
        </button>
        <button className={`source-tab ${source === 'xueqiu' ? 'active' : ''}`} onClick={() => setSource('xueqiu')}>
          雪球 <span className="count">0</span>
        </button>
        <button className={`source-tab ${source === 'stocktwits' ? 'active' : ''}`} onClick={() => setSource('stocktwits')}>
          StockTwits <span className="count">0</span>
        </button>
      </div>

      <div className="filter-bar">
        <div className={`filter-chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>全部</div>
        <div className={`filter-chip ${filter === 'bullish' ? 'active' : ''}`} onClick={() => setFilter('bullish')}>🟢 看多</div>
        <div className={`filter-chip ${filter === 'bearish' ? 'active' : ''}`} onClick={() => setFilter('bearish')}>🔴 看空</div>
        <div className={`filter-chip ${filter === 'neutral' ? 'active' : ''}`} onClick={() => setFilter('neutral')}>⚪ 中性</div>
        <div className="filter-chip" style={{ marginLeft: 'auto' }}>📊 按影响力排序</div>
      </div>

      {showTweets && filterBy(tweets).map((t, i) => <Tweet key={'t'+i} t={t}/>)}
      {showReddit && filterBy(posts).map((p, i) => <RedditPost key={'r'+i} p={p}/>)}
    </div>
  );
}

function KOLOpinions({ stock }) {
  const opinions = window.SOCIAL_DATA.kolOpinions[stock.code];
  if (!opinions) {
    return (
      <div className="card">
        <div className="card-head"><div className="card-title">机构大V动向</div></div>
        <div className="card-body text-3 text-sm">暂无该股机构披露数据</div>
      </div>
    );
  }
  return (
    <div className="card">
      <div className="card-head">
        <div className="card-title">机构大V动向</div>
        <span className="text-3 text-xs">基于 13F 文件 + 公开表态</span>
      </div>
      <div className="card-body">
        <div className="kol-list">
          {opinions.map(o => (
            <div key={o.name} className="kol-item">
              <div className="kol-avatar">{o.name.split(' ').map(w => w[0]).join('').slice(0,2)}</div>
              <div className="kol-info">
                <div className="kol-name">{o.name}</div>
                <div className="kol-firm">{o.firm} · {o.date}</div>
                <div className="kol-position">{o.position}</div>
              </div>
              <span className={`kol-stance ${o.stance === 'bullish' ? 'up-bg' : 'down-bg'}`}>
                {o.stance === 'bullish' ? '看多' : '看空'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SocialSentiment, TrendingTopics, SocialFeed, KOLOpinions });
