/* Long Horizon — economy news, explained in three lines.

   Renders the brief cards and the glossary on economy.html in all three
   languages, so an update touches this file alone. Updated roughly twice a
   week, on the same rhythm as the voices feed on future.html.

   Rules for anything added here:

     1. Every brief carries at least one source URL. Every number in it must
        appear in a linked source. No source, no brief.
     2. `sum` is exactly three lines of what happened, in plain words. Report
        what was reported ("X reported", "is expected"), never a forecast of
        our own and never a price view.
     3. `why` explains the mechanism, for someone who has never read a
        financial page. `hold` is what it means for someone holding for
        decades. Neither is a recommendation.
     4. A brief about an event that has not happened yet (a rate decision,
        a data release) gets `pending`. When the result is out, rewrite the
        brief with the result, drop `pending`, and set the new date.
     5. Every term in `terms` must exist in GLOSSARY. Add the term there
        first if it is new.
     6. Newest first. Keep about the last eight weeks on the page; older
        briefs can be deleted, because the glossary and the linked pages
        carry what lasts.
*/

(function () {
  "use strict";

  var UPDATED = "2026-12-09";

  var LABEL = {
    en: {
      updated: "Last updated", summary: "In three lines", why: "Why it moved",
      hold: "For a long-term holder", terms: "Key terms", more: "Read more on this site",
      sources: "Sources", pending: "Not decided yet — this card will be updated with the result.",
      background: "Background", all: "All", empty: "No briefs yet.", filter: "Filter by region"
    },
    ja: {
      updated: "最終更新", summary: "3行まとめ", why: "なぜ動いたのか",
      hold: "長期投資家にとって", terms: "キーワード", more: "このサイトで詳しく",
      sources: "出典", pending: "まだ決定前です。結果が出たらこのカードを更新します。",
      background: "背景", all: "すべて", empty: "まだ記事がありません。", filter: "地域で絞り込む"
    },
    ko: {
      updated: "마지막 업데이트", summary: "3줄 요약", why: "왜 움직였나",
      hold: "장기 투자자에게", terms: "핵심 용어", more: "이 사이트에서 더 보기",
      sources: "출처", pending: "아직 결정 전입니다. 결과가 나오면 이 카드를 업데이트합니다.",
      background: "배경", all: "전체", empty: "아직 항목이 없습니다.", filter: "지역별 보기"
    }
  };

  var TAGS = {
    us: { en: "United States", ja: "米国", ko: "미국" },
    jp: { en: "Japan", ja: "日本", ko: "일본" },
    kr: { en: "Korea", ja: "韓国", ko: "한국" },
    world: { en: "World", ja: "世界", ko: "세계" }
  };

  /* ---------- glossary: every term used by a brief ---------- */

  var GLOSSARY = {
    "policy-rate": {
      en: ["Policy rate", "The interest rate a central bank sets for overnight lending between banks. Every other rate in the economy — deposits, mortgages, corporate loans — is priced off it. Raising it cools spending and inflation; cutting it does the opposite."],
      ja: ["政策金利", "中央銀行が決める、銀行同士の翌日物の貸し借りの金利。預金・住宅ローン・企業融資など世の中の金利はすべてこれを基準に決まります。上げれば消費と物価が冷え、下げればその逆です。"],
      ko: ["기준금리", "중앙은행이 정하는 은행 간 초단기 자금 거래의 금리. 예금·주택담보대출·기업대출 등 경제 안의 모든 금리가 이것을 기준으로 정해집니다. 올리면 소비와 물가가 식고, 내리면 그 반대입니다."]
    },
    "bp": {
      en: ["Basis point (bp)", "One hundredth of a percentage point. A \"25 bp hike\" moves a rate from 3.75% to 4.00%."],
      ja: ["ベーシスポイント(bp)", "0.01%のこと。「25bpの利上げ」なら3.75%が4.00%になります。"],
      ko: ["베이시스포인트(bp)", "0.01%포인트. \"25bp 인상\"이면 3.75%가 4.00%가 됩니다."]
    },
    "inflation": {
      en: ["Inflation (CPI, PCE)", "The rate at which prices rise. CPI (consumer price index) tracks a basket of goods and services households buy; PCE is the measure the US Federal Reserve prefers. Most central banks aim for about 2% a year."],
      ja: ["インフレ率(CPI・PCE)", "物価が上がるスピード。CPI(消費者物価指数)は家計が買うモノとサービスの値段を、PCEは米連邦準備制度(FRB)が重視する個人消費支出の物価を測ります。多くの中央銀行は年2%前後を目標にしています。"],
      ko: ["인플레이션(CPI·PCE)", "물가가 오르는 속도. CPI(소비자물가지수)는 가계가 사는 상품·서비스 가격을, PCE는 미국 연준이 더 중시하는 개인소비지출 물가를 측정합니다. 대부분의 중앙은행은 연 2% 안팎을 목표로 합니다."]
    },
    "core-inflation": {
      en: ["Core inflation", "Inflation with food and energy stripped out, because those two jump around. When core inflation rises, price pressure has spread beyond fuel into the wider economy — which is what makes central banks act."],
      ja: ["コアインフレ", "値動きの激しい食品とエネルギーを除いた物価上昇率。これが上がると、物価高が燃料だけでなく経済全体に広がったことを意味し、中央銀行が動く理由になります。"],
      ko: ["근원 인플레이션", "변동이 큰 식품과 에너지를 뺀 물가 상승률. 이것이 오르면 물가 압력이 연료를 넘어 경제 전반으로 번졌다는 뜻이고, 중앙은행이 움직이는 이유가 됩니다."]
    },
    "payrolls": {
      en: ["Nonfarm payrolls", "The monthly count of US jobs added or lost outside farming, published on the first Friday of most months. It is the single most-watched number for how strong the US economy is."],
      ja: ["非農業部門雇用者数", "農業以外で毎月何人の雇用が増減したかを示す米国の統計。原則として毎月第1金曜日に発表され、米国経済の強さを測る最も注目度の高い数字です。"],
      ko: ["비농업 고용자 수", "농업을 제외하고 한 달 동안 늘거나 줄어든 미국 일자리 수. 대개 매달 첫째 금요일에 발표되며, 미국 경기를 보는 가장 주목받는 숫자입니다."]
    },
    "unemployment": {
      en: ["Unemployment rate", "The share of people who want a job and are looking for one but do not have one. It can fall even when few jobs are added, if people stop looking."],
      ja: ["失業率", "働く意思があって仕事を探しているのに職がない人の割合。仕事探しをやめる人が増えると、雇用が増えていなくても下がることがあります。"],
      ko: ["실업률", "일할 의사가 있고 일자리를 찾고 있지만 직업이 없는 사람의 비율. 구직을 포기하는 사람이 늘면 일자리가 늘지 않아도 내려갈 수 있습니다."]
    },
    "real-wage": {
      en: ["Real wages", "Pay growth minus inflation. If wages rise 3% while prices rise 3.8%, workers can buy less than a year ago, even though their paycheck is bigger."],
      ja: ["実質賃金", "賃金の伸びから物価上昇を差し引いたもの。賃金が3%増えても物価が3.8%上がれば、給料の額は増えても買えるものは減っています。"],
      ko: ["실질임금", "임금 상승률에서 물가 상승률을 뺀 것. 임금이 3% 올라도 물가가 3.8% 오르면, 월급 액수는 늘었어도 살 수 있는 것은 줄어든 것입니다."]
    },
    "stagflation": {
      en: ["Stagflation", "Stagnant growth and high inflation at the same time. It is the hardest case for a central bank: raising rates fights prices but deepens the slowdown. The 1970s oil shocks are the textbook example."],
      ja: ["スタグフレーション", "景気停滞と高インフレが同時に起きる状態。利上げで物価を抑えれば景気がさらに冷えるため、中央銀行にとって最も難しい局面です。1970年代の石油危機が典型例です。"],
      ko: ["스태그플레이션", "경기 침체와 높은 물가가 동시에 오는 상태. 금리를 올리면 물가는 잡지만 경기가 더 나빠지기 때문에 중앙은행에 가장 어려운 국면입니다. 1970년대 오일쇼크가 대표적인 예입니다."]
    },
    "fx": {
      en: ["Exchange rate", "The price of one currency in another. \"160 yen per dollar\" means one dollar buys 160 yen; when the number rises, the yen has weakened. Money tends to flow toward the currency that pays higher interest."],
      ja: ["為替レート", "ある通貨を別の通貨で表した値段。「1ドル=160円」は1ドルで160円買えるという意味で、数字が大きくなるほど円安です。お金は金利の高い通貨へ流れやすい傾向があります。"],
      ko: ["환율", "한 통화를 다른 통화로 나타낸 가격. \"달러당 1,320원\"은 1달러로 1,320원을 살 수 있다는 뜻이고, 숫자가 작아지면 원화 강세입니다. 돈은 금리가 높은 통화 쪽으로 흐르는 경향이 있습니다."]
    },
    "cross-rate": {
      en: ["Cross rate", "An exchange rate between two currencies that are both usually quoted against the dollar, such as won per 100 yen. It moves when the two currencies move differently against the dollar."],
      ja: ["クロスレート", "円とウォンのように、どちらも通常はドルを基準に取引される通貨同士の交換レート。両通貨の対ドルの動きがずれると変化します。"],
      ko: ["재정환율(크로스 레이트)", "원/엔처럼 둘 다 보통 달러를 기준으로 거래되는 통화끼리의 환율. 두 통화가 달러 대비 서로 다르게 움직일 때 변합니다."]
    },
    "intervention": {
      en: ["Currency intervention", "When a government buys or sells its own currency in the market to slow a sharp move. Japan's Ministry of Finance buys yen with its dollar reserves when the yen falls too fast."],
      ja: ["為替介入", "急激な為替の動きを抑えるため、政府が自国通貨を市場で売買すること。日本では円安が急すぎるとき、財務省が外貨準備のドルを売って円を買います。"],
      ko: ["외환 개입", "환율이 급격히 움직일 때 정부가 시장에서 자국 통화를 사거나 팔아 속도를 늦추는 것. 일본은 엔화가 너무 빨리 약해지면 재무성이 보유 달러를 팔고 엔화를 삽니다."]
    },
    "bond-yield": {
      en: ["Bond yield", "The annual return you lock in by buying a government bond today. When yields rise, newly issued bonds pay more — and older bonds, and stocks, become relatively less attractive."],
      ja: ["国債利回り", "今その国債を買った場合に得られる年あたりの利回り。利回りが上がると新しい国債の魅力が増し、既存の債券や株式は相対的に見劣りします。"],
      ko: ["국채 금리(수익률)", "지금 국채를 사면 확보하는 연간 수익률. 금리가 오르면 새로 발행되는 채권의 매력이 커지고, 기존 채권과 주식은 상대적으로 덜 매력적이 됩니다."]
    },
    "run-rate": {
      en: ["Annualized revenue run rate", "A recent month's revenue multiplied by twelve. It shows the current pace of a fast-growing company, but it is a snapshot, not a year of actual sales."],
      ja: ["年換算売上(ランレート)", "直近1か月の売上を12倍した数字。急成長企業の現在のペースを示しますが、1年分の実績ではなくあくまで瞬間の速度です。"],
      ko: ["연환산 매출(런레이트)", "최근 한 달 매출에 12를 곱한 숫자. 빠르게 크는 회사의 현재 속도를 보여주지만, 실제 1년 매출이 아니라 한순간의 스냅샷입니다."]
    },
    "ai-capex": {
      en: ["AI capital spending", "The money companies spend building data centers, buying chips and securing power for AI. Chipmakers' revenue is other companies' capex — so doubts about whether AI pays off hit chip stocks first."],
      ja: ["AI設備投資", "企業がAIのためにデータセンター建設、半導体購入、電力確保に使うお金。半導体メーカーの売上は他社の設備投資なので、AIが儲かるのか疑われると真っ先に半導体株が売られます。"],
      ko: ["AI 설비투자", "기업이 AI를 위해 데이터센터 건설, 반도체 구매, 전력 확보에 쓰는 돈. 반도체 회사의 매출은 다른 회사의 설비투자이므로, AI가 돈이 되느냐는 의심이 생기면 반도체주가 가장 먼저 흔들립니다."]
    },
    "risk-off": {
      en: ["Risk-off", "A mood in which investors sell what feels risky (growth stocks, emerging markets) all at once and move toward cash, bonds or the dollar. It describes behavior, not a change in any company's value."],
      ja: ["リスクオフ", "投資家が成長株や新興国など危なそうに見える資産を一斉に売り、現金・債券・ドルなどに逃げる雰囲気のこと。行動を表す言葉で、企業価値が変わったことを意味するわけではありません。"],
      ko: ["위험 회피(리스크 오프)", "투자자들이 성장주나 신흥국처럼 위험해 보이는 자산을 한꺼번에 팔고 현금·채권·달러로 옮기는 분위기. 행동을 묘사하는 말이지, 기업 가치가 바뀌었다는 뜻은 아닙니다."]
    },
    "foreign-flows": {
      en: ["Foreign net selling", "When overseas investors sell more of a country's shares than they buy. In Korea it moves both the KOSPI and the won, because foreigners convert their sale proceeds back into dollars."],
      ja: ["外国人の売り越し", "海外投資家がその国の株を買うより多く売ること。韓国では売却代金をドルに替えるため、KOSPIとウォンの両方を動かします。"],
      ko: ["외국인 순매도", "해외 투자자가 한 나라의 주식을 사는 것보다 더 많이 파는 것. 한국에서는 매도 대금을 달러로 바꾸기 때문에 코스피와 원화를 함께 움직입니다."]
    },
    "gdp": {
      en: ["GDP (annualized)", "Gross domestic product: the value of everything an economy produces. Japan and the US usually report quarterly GDP \"annualized\", meaning the quarter's change stretched to a yearly pace, so a 0.2% quarterly fall shows up as roughly 0.8%. First estimates are often revised."],
      ja: ["GDP(年率換算)", "国内総生産。その国の経済が生み出したモノやサービスの価値の合計です。日本や米国の四半期GDPは「年率換算」で示されることが多く、1四半期の変化が1年続いた場合のペースなので、前期比0.2%減はおよそ年率0.8%減になります。速報値はあとで改定されることがよくあります。"],
      ko: ["GDP(연율 환산)", "국내총생산. 한 나라 경제가 만들어 낸 상품과 서비스 가치의 합입니다. 일본과 미국의 분기 GDP는 보통 '연율'로 발표되는데, 한 분기의 변화가 1년 내내 이어졌을 때의 속도라서 전 분기 대비 0.2% 감소는 연율 약 0.8% 감소가 됩니다. 속보치는 나중에 수정되는 경우가 많습니다."]
    },
    "dot-plot": {
      en: ["Dot plot", "A chart the US Federal Reserve publishes four times a year, in which each official marks where they expect the policy rate to be at the end of coming years. It shows the committee's thinking, not a promise, and it often turns out wrong."],
      ja: ["ドット・プロット", "米FRBが年4回公表する図で、当局者一人ひとりが今後数年の年末に政策金利がどこにあると予想するかを点で示します。委員会の考え方を表すもので約束ではなく、外れることもよくあります。"],
      ko: ["점도표", "미국 연준이 1년에 네 번 공개하는 표로, 위원 각자가 앞으로 몇 년간 연말 기준금리가 어디에 있을지 점으로 찍습니다. 위원회의 생각을 보여줄 뿐 약속이 아니며, 자주 빗나갑니다."]
    },
    "brent": {
      en: ["Brent crude", "The benchmark price for most of the world's oil, quoted in dollars per barrel. Because oil feeds transport, plastics and power, a jump in Brent shows up in almost every price a few months later."],
      ja: ["ブレント原油", "世界の多くの原油取引の基準となる価格で、1バレルあたりのドルで示されます。原油は輸送・樹脂・電力の元になるため、ブレントが跳ねると数か月後にほぼすべての物価に表れます。"],
      ko: ["브렌트유", "세계 대부분의 원유 거래의 기준이 되는 가격으로, 배럴당 달러로 표시됩니다. 원유는 운송·플라스틱·전력의 원료라서 브렌트유가 뛰면 몇 달 뒤 거의 모든 물가에 나타납니다."]
    }
  };

  /* ---------- the briefs, newest first ----------
     d = date of the news (YYYY-MM-DD); tags = keys of TAGS;
     links = pages on this site (same filename exists in every language) */

  var BRIEFS = [
    {
      d: "2026-12-09",
      tags: ["us"],
      title: {
        en: "The Fed raised rates to 4.00–4.25%, and most officials see more hikes ahead",
        ja: "FRBが政策金利を4.00〜4.25%に引き上げ — 多くの当局者はさらなる利上げを想定",
        ko: "연준, 기준금리 4.00~4.25%로 인상 — 대부분의 위원은 추가 인상 전망"
      },
      sum: {
        en: [
          "The Federal Reserve raised its policy rate by a quarter point to 4.00–4.25% on 9 December, its second hike in three months, in a 12–0 vote.",
          "Its statement said \"inflation remains elevated\" (PCE prices were up 3.8% in the year to October), and officials' median projection puts the rate at 4.6% by the end of 2027.",
          "Higher rates reach households fast: the 30-year fixed mortgage rate was 7.21% on 3 December, up from 6.76% the week before the September hike."
        ],
        ja: [
          "FRBは12月9日、政策金利を0.25%引き上げて4.00〜4.25%としました。3か月で2回目の利上げで、投票は12対0の全会一致でした。",
          "声明は「インフレは高止まりしている」とし(10月までの1年間のPCE物価は3.8%上昇)、当局者の見通しの中央値では2027年末の政策金利は4.6%です。",
          "利上げはすぐ家計に届きます。米30年固定の住宅ローン金利は12月3日時点で7.21%と、9月の利上げ前の週の6.76%から上がっています。"
        ],
        ko: [
          "연준은 12월 9일 기준금리를 0.25%p 올려 4.00~4.25%로 정했습니다. 3개월 만의 두 번째 인상이며, 표결은 12대 0 만장일치였습니다.",
          "성명은 \"인플레이션이 여전히 높다\"고 밝혔고(10월까지 1년간 PCE 물가 3.8% 상승), 위원들의 전망 중간값은 2027년 말 기준금리를 4.6%로 봅니다.",
          "금리 인상은 가계에 빠르게 전해집니다. 미국 30년 고정 주택담보대출 금리는 12월 3일 7.21%로, 9월 인상 전 주의 6.76%보다 올랐습니다."
        ]
      },
      why: {
        en: "The Fed hiked even though the US lost jobs in November, because it judged inflation the bigger risk. The decision itself was expected; what moves markets is the outlook. Each official writes down where they expect the rate to be, a chart called the dot plot, and 17 of 18 now see it higher at the end of 2027 than today. Higher expected rates make loans dearer and bonds pay more, which lowers what investors will pay today for companies' future profits.",
        ja: "11月の米雇用は減りましたが、FRBは物価のほうが大きなリスクだと判断して利上げしました。利上げ自体は予想どおりで、市場が注目したのは先の見通しです。当局者一人ひとりが金利の予想水準を点で示す「ドット・プロット」では、18人中17人が2027年末の金利を今より高いと見ています。金利が高く続くと見られれば、借り入れは高くつき債券の利回りは上がり、企業の将来の利益に今払える値段(株価)は下がりやすくなります。",
        ko: "11월 미국 일자리는 줄었지만, 연준은 물가가 더 큰 위험이라고 보고 금리를 올렸습니다. 인상 자체는 예상된 일이었고, 시장이 주목한 것은 앞으로의 전망입니다. 위원 각자가 예상 금리 수준을 점으로 찍는 '점도표'에서 18명 중 17명이 2027년 말 금리를 지금보다 높게 봤습니다. 금리가 높게 유지될 것으로 보이면 대출은 비싸지고 채권 수익률은 올라, 기업의 미래 이익에 지금 지불할 가격(주가)은 내려가기 쉽습니다."
      },
      hold: {
        en: "Over a 30-year holding period you will live through several full cycles of hikes and cuts, and the dot plot has often been wrong about the next one. What you control is buying on a schedule and holding an allocation you can keep through either.",
        ja: "30年の投資期間には、利上げと利下げのサイクルを何度も経験し、ドット・プロットの予想も外れることがよくあります。自分で決められるのは、決まったペースで買い続けることと、どちらの局面でも維持できる資産配分です。",
        ko: "30년 보유 기간 동안 금리 인상과 인하 사이클을 여러 번 겪게 되고, 점도표의 예상도 자주 빗나갑니다. 내가 통제할 수 있는 것은 정해진 주기로 사는 것, 그리고 어느 국면에서도 유지할 수 있는 자산 배분입니다."
      },
      terms: ["policy-rate", "bp", "inflation", "dot-plot", "stagflation"],
      links: [
        { href: "principles.html#time-in-market", t: { en: "Time in the market vs. timing", ja: "時間を味方にする vs タイミング", ko: "시장에 머무는 시간 vs 타이밍" } },
        { href: "strategy.html#dca", t: { en: "Buying on a schedule", ja: "定額で積み立てる", ko: "정해진 주기로 사기" } },
        { href: "strategy.html#allocation", t: { en: "Allocation by horizon", ja: "期間別の資産配分", ko: "기간별 자산 배분" } }
      ],
      src: [
        { n: "Federal Reserve statement (9 Dec 2026)", u: "https://www.federalreserve.gov/monetarypolicy/files/monetary20261209a1.pdf" },
        { n: "StockTitan (9 Dec 2026)", u: "https://www.stocktitan.net/articles/fed-rate-decision-december-9-2026" }
      ]
    },
    {
      d: "2026-12-08",
      tags: ["jp"],
      title: {
        en: "Japan's economy shrank more than first thought in July–September",
        ja: "日本の7〜9月期GDP、速報より大きなマイナスに改定",
        ko: "일본 3분기 GDP, 속보치보다 더 큰 마이너스로 수정"
      },
      sum: {
        en: [
          "Revised data on 8 December showed Japan's GDP fell at a 0.8% annualized rate in July–September, worse than the first estimate of a 0.1% fall.",
          "Weaker exports did most of the damage; business investment rose 1.8% on the quarter while household consumption slipped 0.2%.",
          "Markets still treat a Bank of Japan hike from 1.25% to 1.5% next week as close to certain, even as real wages grew only 0.9% in October, the slowest since January."
        ],
        ja: [
          "12月8日発表の改定値で、日本の7〜9月期GDPは年率0.8%減となり、速報値の0.1%減から下方修正されました。",
          "主な原因は輸出の弱さです。設備投資は前期比1.8%増えた一方、個人消費は0.2%減りました。",
          "それでも市場は、来週の日銀会合で政策金利が1.25%から1.5%へ引き上げられるのはほぼ確実と見ています。10月の実質賃金の伸びは前年比0.9%と、1月以来の低さでした。"
        ],
        ko: [
          "12월 8일 발표된 수정치에서 일본의 3분기(7~9월) GDP는 연율 0.8% 감소로, 속보치 0.1% 감소보다 하향 조정됐습니다.",
          "주된 원인은 수출 부진입니다. 설비투자는 전 분기보다 1.8% 늘었지만 개인소비는 0.2% 줄었습니다.",
          "그래도 시장은 다음 주 일본은행이 기준금리를 1.25%에서 1.5%로 올리는 것을 거의 확실하게 봅니다. 10월 실질임금 상승률은 전년 대비 0.9%로 1월 이후 가장 낮았습니다."
        ]
      },
      why: {
        en: "\"Annualized\" means the quarter's change stretched to a full year: a 0.2% fall in one quarter is roughly a 0.8% yearly pace. Normally a shrinking economy argues for lower rates. The Bank of Japan is expected to hike anyway because it is more worried about prices, and because a weak yen makes imports, especially energy, more expensive. With the Fed also raising rates, the gap between US and Japanese rates that pulls money out of the yen has not closed.",
        ja: "「年率」とは、1四半期の変化が1年続いたと仮定した数字です。1四半期で0.2%減なら、年率ではおよそ0.8%減になります。普通は景気が縮めば利下げの理由になりますが、日銀は物価の上振れをより警戒しており、円安でエネルギーなどの輸入品が高くなっていることもあって、それでも利上げすると見られています。FRBも利上げしたため、円からお金を引き離す日米の金利差は縮まっていません。",
        ko: "'연율'은 한 분기의 변화가 1년 내내 이어졌다고 가정한 숫자입니다. 한 분기에 0.2% 줄었다면 연율로는 약 0.8% 감소입니다. 보통 경기가 줄어들면 금리 인하 이유가 되지만, 일본은행은 물가 상승을 더 경계하고 있고 엔화 약세로 에너지 등 수입품이 비싸진 점도 있어 그래도 금리를 올릴 것으로 보입니다. 연준도 금리를 올렸기 때문에, 돈을 엔화에서 빠져나가게 하는 미·일 금리 차는 좁혀지지 않았습니다."
      },
      hold: {
        en: "One quarter's GDP is a rough first draft. This one was revised from -0.1% to -0.8% within weeks. Stock markets and the economy also rarely move in step. For a decade-long holder, a single GDP print is information, not a signal to act on.",
        ja: "1四半期のGDPは大まかな下書きにすぎず、今回も数週間で-0.1%から-0.8%へ改定されました。株式市場と景気が同じ動きをすることもまれです。10年以上持つ投資家にとって、1回のGDP統計は知っておく情報であって、行動の合図ではありません。",
        ko: "한 분기의 GDP는 대략적인 초안일 뿐이며, 이번에도 몇 주 만에 -0.1%에서 -0.8%로 수정됐습니다. 주식시장과 경기가 같은 방향으로 움직이는 경우도 드뭅니다. 10년 이상 보유하는 투자자에게 GDP 발표 한 번은 알아둘 정보이지, 행동할 신호가 아닙니다."
      },
      terms: ["gdp", "policy-rate", "real-wage", "fx"],
      links: [
        { href: "markets.html#japan", t: { en: "Japan's market history", ja: "日本市場の歴史", ko: "일본 시장의 역사" } },
        { href: "markets.html#currency", t: { en: "Holding US stocks in yen or won", ja: "円やウォンで米国株を持つということ", ko: "엔화·원화로 미국 주식을 보유한다는 것" } },
        { href: "principles.html#behavior", t: { en: "The behavior gap", ja: "行動のギャップ", ko: "행동 격차" } }
      ],
      src: [
        { n: "Reuters via Investing.com (8 Dec 2026)", u: "https://www.investing.com/news/economy-news/japan-revises-q3-gdp-down-to-annualised-08-contraction-5072194" }
      ]
    },
    {
      d: "2026-12-04",
      tags: ["us", "kr", "world"],
      title: {
        en: "Doubts about AI payoffs hit chip stocks, and the KOSPI fell 5%",
        ja: "AIは儲かるのか — 疑念で半導体株が急落、KOSPIは5%安",
        ko: "AI가 돈이 될까 — 의심에 반도체주 급락, 코스피 5% 하락"
      },
      sum: {
        en: [
          "The Wall Street Journal reported that OpenAI's annualized revenue had stalled near $50 billion, about 20% below its own internal expectations.",
          "Nvidia fell about 8% and CoreWeave about 12% as investors questioned whether the money spent on AI data centers will earn a return.",
          "In Seoul the KOSPI fell 5.01% to 5,241.55 on 4 December as foreign investors sold, and the KOSDAQ fell 5.92%."
        ],
        ja: [
          "ウォール・ストリート・ジャーナルは、OpenAIの年換算売上が約500億ドルで伸び悩み、社内見通しを約20%下回っていると報じました。",
          "AIデータセンターへの巨額投資が回収できるのか疑問視され、エヌビディアは約8%、コアウィーブは約12%下落しました。",
          "ソウルでは12月4日、外国人の売りでKOSPIが5.01%安の5,241.55、KOSDAQが5.92%安となりました。"
        ],
        ko: [
          "월스트리트저널은 OpenAI의 연환산 매출이 약 500억 달러에서 정체돼 내부 기대치보다 약 20% 낮다고 보도했습니다.",
          "AI 데이터센터에 쏟은 돈을 회수할 수 있느냐는 의문이 커지며 엔비디아는 약 8%, 코어위브는 약 12% 하락했습니다.",
          "서울에서는 12월 4일 외국인 매도 속에 코스피가 5.01% 내린 5,241.55, 코스닥이 5.92% 내린 채 마감했습니다."
        ]
      },
      why: {
        en: "The AI trade is a chain: AI companies' revenue is supposed to pay for data centers, and data centers pay for chips. When the first link looks weaker than hoped, markets reprice the whole chain at once. Korea feels it sharply because chipmakers are a large part of the KOSPI, and foreign selling also pushes on the won.",
        ja: "AI相場は「AI企業の売上→データセンター投資→半導体の売上」という鎖でつながっています。最初の輪が期待より弱く見えると、鎖全体が一度に見直されます。韓国は半導体がKOSPIの大きな割合を占めるうえ、外国人の売りがウォンにも響くため、影響が大きく出ました。",
        ko: "AI 랠리는 'AI 기업 매출 → 데이터센터 투자 → 반도체 매출'로 이어진 사슬입니다. 첫 고리가 기대보다 약해 보이면 사슬 전체가 한꺼번에 재평가됩니다. 한국은 반도체가 코스피에서 차지하는 비중이 크고, 외국인 매도가 원화에도 영향을 주기 때문에 충격이 더 컸습니다."
      },
      hold: {
        en: "One report moving a whole sector in a day is the kind of noise the Crashes page is about. What matters over decades is whether AI earnings show up across years, not one month's run rate — and whether your portfolio depends on a single theme.",
        ja: "一つの報道で業種全体が一日で動くのは、「暴落対策」ページで扱うノイズの典型です。数十年単位で大事なのは、ひと月のランレートではなく、AIの利益が何年にもわたって実際に出るかどうか、そして自分のポートフォリオが一つのテーマに依存していないかです。",
        ko: "보도 하나로 업종 전체가 하루 만에 움직이는 것은 '폭락 대비' 페이지에서 다루는 전형적인 소음입니다. 수십 년 단위에서 중요한 것은 한 달의 런레이트가 아니라 AI 이익이 여러 해에 걸쳐 실제로 나오는지, 그리고 내 포트폴리오가 한 가지 테마에 기대고 있지 않은지입니다."
      },
      terms: ["run-rate", "ai-capex", "risk-off", "foreign-flows"],
      links: [
        { href: "equities.html#value-chain", t: { en: "The AI value chain", ja: "AIのバリューチェーン", ko: "AI 가치사슬" } },
        { href: "survival.html#playbook", t: { en: "What to do in a sell-off", ja: "急落時にやること", ko: "급락할 때 할 일" } },
        { href: "markets.html#korea", t: { en: "Why the KOSPI swings", ja: "KOSPIが大きく動く理由", ko: "코스피가 크게 흔들리는 이유" } }
      ],
      src: [
        { n: "Fortune (4 Dec 2026)", u: "https://fortune.com/2026/12/04/openai-revenue-stagnates-report-gpt-6-2-model/" },
        { n: "Seoul Economic Daily (4 Dec 2026)", u: "https://en.sedaily.com/economy/2026/12/04/won-reverses-course-as-kospi-plunges-5-percent" }
      ]
    },
    {
      d: "2026-12-04",
      tags: ["us"],
      title: {
        en: "The US lost 6,000 jobs in November — while prices keep rising",
        ja: "米国の雇用、11月は6,000人減 — 物価は上昇が続く",
        ko: "미국 11월 일자리 6,000개 감소 — 물가는 계속 상승"
      },
      sum: {
        en: [
          "US nonfarm payrolls fell by 6,000 in November, against forecasts of a 90,000 gain; the unemployment rate edged down to 4.0%.",
          "Average hourly pay was up 3.0% on a year earlier, below the latest inflation reading (PCE prices up 3.8% in October), so real wages are shrinking.",
          "Stocks opened lower on the news: the S&P 500 fund SPY was down 0.7% and the Nasdaq-100 fund QQQ 1.7%."
        ],
        ja: [
          "11月の米非農業部門雇用者数は、9万人増の予想に対して6,000人減でした。失業率は4.0%へわずかに低下しました。",
          "平均時給は前年比3.0%増で、最新の物価上昇率(10月のPCE物価3.8%)を下回り、実質賃金は目減りしています。",
          "発表を受けて株式は安く始まり、S&P500連動のSPYは0.7%安、ナスダック100連動のQQQは1.7%安で寄り付きました。"
        ],
        ko: [
          "11월 미국 비농업 고용은 9만 명 증가 예상과 달리 6,000명 감소했습니다. 실업률은 4.0%로 소폭 내려갔습니다.",
          "평균 시급은 1년 전보다 3.0% 올라 최근 물가 상승률(10월 PCE 물가 3.8%)보다 낮았고, 실질임금은 줄어들고 있습니다.",
          "발표 직후 주식은 약세로 출발해 S&P500 추종 SPY는 0.7%, 나스닥100 추종 QQQ는 1.7% 하락 출발했습니다."
        ]
      },
      why: {
        en: "The Fed has two jobs: keep prices stable and keep people employed. Usually they point the same way. Right now they don't — prices argue for higher rates, jobs argue against. Weak growth with high inflation is the uncomfortable mix called stagflation, which is why every data point gets over-read.",
        ja: "FRBには「物価の安定」と「雇用の最大化」という二つの役目があります。普段は同じ方向を向きますが、今は物価は利上げを、雇用は利上げ見送りを求めています。景気が弱いのに物価が高い組み合わせはスタグフレーションと呼ばれ、だからこそ一つひとつの指標に市場が過敏になります。",
        ko: "연준에는 '물가 안정'과 '고용 극대화'라는 두 가지 임무가 있습니다. 보통은 같은 방향을 가리키지만, 지금은 물가는 인상을, 고용은 동결을 요구합니다. 경기는 약한데 물가는 높은 조합을 스태그플레이션이라 부르며, 그래서 지표 하나하나에 시장이 과민하게 반응합니다."
      },
      hold: {
        en: "Stagflation is the environment that tests a stocks-and-bonds mix hardest, because both can fall together. It is a reason to hold an allocation you have stress-tested, not a reason to change it after a single jobs report.",
        ja: "スタグフレーションは株と債券が同時に下がりうるため、資産配分が最も試される環境です。それは事前に耐性を確かめた配分を持つ理由であって、雇用統計一回で配分を変える理由ではありません。",
        ko: "스태그플레이션은 주식과 채권이 함께 떨어질 수 있어 자산 배분이 가장 크게 시험받는 환경입니다. 미리 견딜 수 있는지 점검한 배분을 갖춰야 할 이유이지, 고용 지표 한 번에 배분을 바꿀 이유는 아닙니다."
      },
      terms: ["payrolls", "unemployment", "real-wage", "stagflation"],
      links: [
        { href: "strategy.html#allocation", t: { en: "Allocation by horizon", ja: "期間別の資産配分", ko: "기간별 자산 배분" } },
        { href: "survival.html#history", t: { en: "Past crashes and recoveries", ja: "過去の暴落と回復", ko: "과거의 폭락과 회복" } }
      ],
      src: [
        { n: "StockTitan (4 Dec 2026)", u: "https://www.stocktitan.net/articles/november-2026-jobs-report" }
      ]
    },
    {
      d: "2026-12-02",
      tags: ["jp", "kr"],
      title: {
        en: "The yen sits near 160 per dollar; the Bank of Japan is expected to hike on 18 December",
        ja: "円は1ドル160円近辺 — 日銀は12月18日に利上げの見通し",
        ko: "엔화 달러당 160엔 부근 — 일본은행 12월 18일 금리 인상 전망"
      },
      sum: {
        en: [
          "The yen has hovered near 160 per dollar — the level at which Japan's Ministry of Finance bought ¥15.4 trillion of yen between 30 July and 3 August.",
          "The Bank of Japan (policy rate 1.25%) meets on 17–18 December, and markets price a strong chance of a hike to 1.5%.",
          "Against the won, the yen fell to 824.49 won per 100 yen on 2 December, its weakest since December 2007."
        ],
        ja: [
          "円は1ドル160円近辺で推移しています。財務省が7月30日〜8月3日に15.4兆円の円買い介入を行った水準です。",
          "日銀(政策金利1.25%)は12月17〜18日に会合を開き、市場は1.5%への利上げの可能性を高く織り込んでいます。",
          "ウォンに対しても円は12月2日に100円=824.49ウォンまで下がり、2007年12月以来の円安・ウォン高となりました。"
        ],
        ko: [
          "엔화는 달러당 160엔 부근에서 움직이고 있습니다. 일본 재무성이 7월 30일~8월 3일 15.4조 엔 규모로 엔화를 사들였던 수준입니다.",
          "일본은행(기준금리 1.25%)은 12월 17~18일 회의를 열며, 시장은 1.5%로의 인상 가능성을 높게 반영하고 있습니다.",
          "원화 대비로도 엔화는 12월 2일 100엔당 824.49원까지 떨어져 2007년 12월 이후 가장 낮은 수준(원/엔 환율 최저)을 기록했습니다."
        ]
      },
      why: {
        en: "Money flows toward higher interest. US rates are around 4% and Japan's 1.25%, so holding dollars pays more than holding yen; Japan also pays more for imported oil this year. Both push the yen down. A BOJ hike narrows that gap a little, and Japan's 10-year government bond yield, which touched 3% in September for the first time since 1996, shows how far Japanese rates have already moved.",
        ja: "お金は金利の高いほうへ流れます。米国の金利は4%前後、日本は1.25%なので、円よりドルを持つほうが有利です。今年は原油の輸入代金も膨らんでいます。どちらも円安要因です。日銀の利上げはこの差を少し縮めます。日本の10年国債利回りが9月に1996年以来初めて3%に達したことからも、日本の金利がすでに大きく動いたことがわかります。",
        ko: "돈은 금리가 높은 쪽으로 흐릅니다. 미국 금리는 4% 안팎, 일본은 1.25%라 엔화보다 달러를 들고 있는 편이 유리하고, 올해는 원유 수입 비용도 커졌습니다. 둘 다 엔저 요인입니다. 일본은행의 인상은 이 격차를 조금 좁힙니다. 일본 10년 국채 금리가 9월에 1996년 이후 처음으로 3%에 닿은 것을 보면 일본 금리가 이미 얼마나 움직였는지 알 수 있습니다."
      },
      hold: {
        en: "If you live in Japan and hold US funds in NISA, a weak yen has made your statement look better than the funds themselves did — and a stronger yen can take that back. Over decades the businesses matter more than the currency; over a single year the currency can dominate.",
        ja: "日本に住み新NISAで米国株ファンドを持っている人にとって、円安は評価額をファンドの実力以上に良く見せてきました。円高になればその分は戻ります。数十年単位では通貨より企業そのものが効きますが、1年単位では為替が成績を左右することがあります。",
        ko: "일본에 살면서 NISA로 미국 펀드를 들고 있다면, 엔저 덕분에 평가액이 펀드 자체 성과보다 좋아 보였을 것이고 엔고가 되면 그만큼 되돌려질 수 있습니다. 수십 년 단위에서는 통화보다 기업이 중요하지만, 1년 단위에서는 환율이 성적을 좌우하기도 합니다."
      },
      terms: ["fx", "intervention", "cross-rate", "bond-yield", "policy-rate"],
      links: [
        { href: "markets.html#currency", t: { en: "Holding US stocks in yen or won", ja: "円やウォンで米国株を持つということ", ko: "엔화·원화로 미국 주식을 보유한다는 것" } },
        { href: "nisa.html", t: { en: "The NISA guide", ja: "新NISAガイド", ko: "NISA 가이드" } },
        { href: "markets.html#japan", t: { en: "Japan's market history", ja: "日本市場の歴史", ko: "일본 시장의 역사" } }
      ],
      src: [
        { n: "Yahoo Finance / IntelliNews (1 Dec 2026)", u: "https://finance.yahoo.com/economy/policy/articles/yen-brink-japan-weighs-december-142225007.html" },
        { n: "Seoul Economic Daily (2 Dec 2026)", u: "https://en.sedaily.com/economy/2026/12/02/won-flat-against-dollar-despite-global-dollar-strength-won" }
      ]
    },
    {
      d: "2026-11-26",
      tags: ["kr"],
      title: {
        en: "The Bank of Korea raised its rate to 3.25% — because growth is strong",
        ja: "韓国銀行が政策金利を3.25%に — 理由は「景気が強いから」",
        ko: "한국은행 기준금리 3.25%로 인상 — 이유는 '경기가 좋아서'"
      },
      sum: {
        en: [
          "The Bank of Korea raised its base rate by 0.25 points to 3.25% in a 5–2 vote, its third hike of 2026.",
          "It raised its growth forecasts to 3.9% for 2026 and 4.1% for 2027, driven by strong semiconductor exports.",
          "Inflation was 2.8% in October, above the 2% target since the Middle East conflict began; the won has risen about 12% against the dollar in six months."
        ],
        ja: [
          "韓国銀行は政策金利を0.25%引き上げて3.25%としました。採決は5対2で、2026年に入って3回目の利上げです。",
          "好調な半導体輸出を背景に、成長率見通しを2026年3.9%、2027年4.1%へ引き上げました。",
          "10月の物価上昇率は2.8%で、中東紛争以降2%目標を上回り続けています。ウォンはこの半年で対ドル約12%上昇しました。"
        ],
        ko: [
          "한국은행은 기준금리를 0.25%p 올려 3.25%로 결정했습니다. 표결은 5대 2였고, 2026년 들어 세 번째 인상입니다.",
          "반도체 수출 호조로 성장률 전망을 2026년 3.9%, 2027년 4.1%로 올렸습니다.",
          "10월 물가 상승률은 2.8%로, 중동 분쟁 이후 2% 목표를 계속 웃돌고 있습니다. 원화는 최근 6개월간 달러 대비 약 12% 올랐습니다."
        ]
      },
      why: {
        en: "Most hikes you read about are a response to trouble. This one is a response to a boom: chip exports are lifting growth, and higher energy and component prices are lifting inflation. A rising won helps by making imports cheaper, which is part of why the bank signals only a gradual path. The board also said it is watching Seoul-area housing and household debt.",
        ja: "利上げの多くは問題への対応ですが、今回は好景気への対応です。半導体輸出が成長を押し上げ、エネルギーや部品価格の上昇が物価を押し上げています。ウォン高は輸入品を安くして物価を抑える方向に働くため、韓国銀行は緩やかなペースを示唆しています。首都圏の住宅市場と家計債務にも注意を払うとしています。",
        ko: "보통 금리 인상은 문제에 대한 대응이지만, 이번에는 호황에 대한 대응입니다. 반도체 수출이 성장을 끌어올리고, 에너지·부품 가격 상승이 물가를 밀어 올리고 있습니다. 원화 강세는 수입품을 싸게 만들어 물가를 누르는 방향으로 작용하기 때문에, 한국은행은 완만한 속도를 시사했습니다. 수도권 주택 시장과 가계부채도 지켜보겠다고 밝혔습니다."
      },
      hold: {
        en: "If you live in Korea and own US stocks, a stronger won shrinks your dollar gains when you count them in won — the same mechanism as the yen above, in reverse. Higher deposit rates also make the cash part of a portfolio earn more, which is worth knowing but not a reason to abandon a long plan.",
        ja: "韓国に住み米国株を持っている人にとって、ウォン高はドル建ての利益をウォン換算で目減りさせます(上の円の話の逆)。預金金利の上昇で現金部分の利回りも上がりますが、それは長期計画をやめる理由にはなりません。",
        ko: "한국에 살면서 미국 주식을 갖고 있다면, 원화 강세는 달러 수익을 원화로 환산할 때 줄어들게 만듭니다(위의 엔화 이야기의 반대). 예금 금리가 오르면 포트폴리오의 현금 부분도 더 벌지만, 그것이 장기 계획을 접을 이유는 아닙니다."
      },
      terms: ["policy-rate", "inflation", "fx"],
      links: [
        { href: "markets.html#currency", t: { en: "Holding US stocks in won terms", ja: "ウォン建てで米国株を持つ", ko: "원화 기준으로 미국 주식 보유하기" } },
        { href: "accounts.html#korea", t: { en: "Korean accounts and tax", ja: "韓国の口座と税金", ko: "한국의 계좌와 세금" } }
      ],
      src: [
        { n: "Yahoo Finance (26 Nov 2026)", u: "https://finance.yahoo.com/economy/policy/articles/south-korea-lifts-rates-3-145121713.html" },
        { n: "SBS News (26 Nov 2026)", u: "https://news.sbs.co.kr/english/article.do?news_id=N1008864381" }
      ]
    },
    {
      d: "2026-04-07",
      tags: ["world"],
      background: true,
      title: {
        en: "Background: the 2026 oil shock behind this year's rate hikes",
        ja: "背景解説: 今年の利上げの出発点となった2026年の石油ショック",
        ko: "배경 설명: 올해 금리 인상의 출발점, 2026년 오일쇼크"
      },
      sum: {
        en: [
          "Brent crude rose from $61 to $118 a barrel in the first quarter of 2026, the largest inflation-adjusted quarterly rise in US government data going back to 1988.",
          "After military action on 28 February, most tanker traffic through the Strait of Hormuz stopped and Gulf producers shut in output.",
          "Higher energy costs spread into prices worldwide — the common root of the rate hikes in the US, Korea and Japan on this page."
        ],
        ja: [
          "ブレント原油は2026年1〜3月期に1バレル61ドルから118ドルへ上昇しました。米政府の1988年以降のデータで、物価調整後として最大の四半期上昇です。",
          "2月28日の軍事行動以降、ホルムズ海峡を通るタンカーの大半が止まり、湾岸の産油国は生産を停止しました。",
          "エネルギー高は世界中の物価に波及しました。このページにある米国・韓国・日本の利上げに共通する出発点です。"
        ],
        ko: [
          "브렌트유는 2026년 1분기에 배럴당 61달러에서 118달러로 올랐습니다. 미국 정부 통계로 1988년 이후 물가 조정 기준 가장 큰 분기 상승입니다.",
          "2월 28일 군사 행동 이후 호르무즈 해협을 지나는 유조선 대부분이 멈췄고, 걸프 산유국들은 생산을 중단했습니다.",
          "에너지 가격 상승은 전 세계 물가로 번졌습니다. 이 페이지에 나오는 미국·한국·일본 금리 인상의 공통된 출발점입니다."
        ]
      },
      why: {
        en: "Oil feeds almost everything: fuel, shipping, plastics, fertilizer, electricity. A sudden jump raises prices and slows growth at the same time, which is why oil shocks — 1973, 1979, and now 2026 — are the classic trigger for stagflation.",
        ja: "原油は燃料、物流、樹脂、肥料、電力とほぼすべての元になります。急騰すると物価が上がると同時に景気が冷えるため、1973年、1979年、そして2026年の石油ショックはスタグフレーションの典型的な引き金です。",
        ko: "원유는 연료, 물류, 플라스틱, 비료, 전기 등 거의 모든 것의 원료입니다. 갑자기 뛰면 물가는 오르고 경기는 식기 때문에, 1973년·1979년, 그리고 2026년의 오일쇼크는 스태그플레이션의 전형적인 방아쇠입니다."
      },
      hold: {
        en: "Every decade has had at least one shock that felt like it changed everything. The long-run record is built from investors who kept owning productive businesses through them.",
        ja: "どの10年にも、すべてが変わったと感じるショックが少なくとも一度はありました。長期の実績は、その間も生産的な企業を持ち続けた投資家によって作られています。",
        ko: "어느 10년에도 모든 것이 바뀐 것처럼 느껴지는 충격이 적어도 한 번은 있었습니다. 장기 성과의 기록은 그 시기에도 생산적인 기업을 계속 보유한 투자자들이 만든 것입니다."
      },
      terms: ["brent", "inflation", "stagflation"],
      links: [
        { href: "survival.html#why-hold", t: { en: "Why holding through shocks works", ja: "ショックでも持ち続ける理由", ko: "충격에도 계속 보유하는 이유" } },
        { href: "principles.html#risk", t: { en: "How risk behaves over decades", ja: "数十年で見たリスクの性質", ko: "수십 년 단위로 본 위험" } }
      ],
      src: [
        { n: "US Energy Information Administration (7 Apr 2026)", u: "https://www.eia.gov/todayinenergy/detail.php?id=67424" }
      ]
    }
  ];

  /* ---------- rendering ---------- */

  function fmtDate(iso, lang) {
    var p = iso.split("-");
    if (lang === "ja") return p[0] + "年" + (+p[1]) + "月" + (+p[2]) + "日";
    if (lang === "ko") return p[0] + "년 " + (+p[1]) + "월 " + (+p[2]) + "일";
    var M = ["January", "February", "March", "April", "May", "June",
             "July", "August", "September", "October", "November", "December"];
    return M[+p[1] - 1] + " " + (+p[2]) + ", " + p[0];
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function langOf() {
    var lang = document.documentElement.lang || "en";
    return LABEL[lang] ? lang : "en";
  }

  function termNode(key, lang) {
    var g = GLOSSARY[key];
    if (!g) return null;
    var d = el("details", "term");
    d.appendChild(el("summary", null, g[lang][0]));
    d.appendChild(el("p", null, g[lang][1]));
    return d;
  }

  function card(b, lang, L) {
    var c = el("article", "brief" + (b.background ? " brief-bg" : ""));
    c.setAttribute("data-tags", b.tags.join(" "));

    var head = el("div", "brief-head");
    if (b.background) head.appendChild(el("span", "brief-tag brief-tag-bg", L.background));
    b.tags.forEach(function (t) {
      head.appendChild(el("span", "brief-tag brief-tag-" + t, TAGS[t][lang]));
    });
    head.appendChild(el("span", "brief-date", fmtDate(b.d, lang)));
    c.appendChild(head);

    c.appendChild(el("h3", "brief-title", b.title[lang]));

    if (b.pending) c.appendChild(el("p", "brief-pending", L.pending));

    var sum = el("div", "brief-sum");
    sum.appendChild(el("span", "brief-label", L.summary));
    var ol = el("ol");
    b.sum[lang].forEach(function (s) { ol.appendChild(el("li", null, s)); });
    sum.appendChild(ol);
    c.appendChild(sum);

    var why = el("p", "brief-why");
    why.appendChild(el("strong", null, L.why));
    why.appendChild(document.createTextNode(" " + b.why[lang]));
    c.appendChild(why);

    var hold = el("p", "brief-hold");
    hold.appendChild(el("strong", null, L.hold));
    hold.appendChild(document.createTextNode(" " + b.hold[lang]));
    c.appendChild(hold);

    if (b.terms && b.terms.length) {
      var terms = el("div", "brief-terms");
      terms.appendChild(el("span", "brief-label", L.terms));
      var wrap = el("div", "term-list");
      b.terms.forEach(function (k) {
        var n = termNode(k, lang);
        if (n) wrap.appendChild(n);
      });
      terms.appendChild(wrap);
      c.appendChild(terms);
    }

    if (b.links && b.links.length) {
      var more = el("div", "brief-more");
      more.appendChild(el("span", "brief-label", L.more));
      b.links.forEach(function (l) {
        var a = el("a", null, l.t[lang] + " →");
        a.href = l.href;
        more.appendChild(a);
      });
      c.appendChild(more);
    }

    var src = el("p", "brief-src");
    src.appendChild(document.createTextNode(L.sources + ": "));
    b.src.forEach(function (s, i) {
      if (i) src.appendChild(document.createTextNode(" · "));
      var a = el("a", null, s.n);
      a.href = s.u;
      a.target = "_blank";
      a.rel = "noopener nofollow";
      src.appendChild(a);
    });
    c.appendChild(src);
    return c;
  }

  function renderBriefs(root) {
    var lang = langOf();
    var L = LABEL[lang];
    root.textContent = "";
    root.appendChild(el("p", "voices-updated", L.updated + ": " + fmtDate(UPDATED, lang)));

    if (!BRIEFS.length) {
      root.appendChild(el("p", "small", L.empty));
      return;
    }

    var bar = el("div", "brief-filter");
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", L.filter);
    var list = el("div", "brief-list");
    var cards = BRIEFS.map(function (b) { return card(b, lang, L); });
    cards.forEach(function (c) { list.appendChild(c); });

    var keys = ["all", "us", "jp", "kr", "world"];
    var buttons = keys.map(function (k) {
      var btn = el("button", null, k === "all" ? L.all : TAGS[k][lang]);
      btn.type = "button";
      btn.setAttribute("aria-pressed", k === "all" ? "true" : "false");
      btn.addEventListener("click", function () {
        buttons.forEach(function (o) { o.setAttribute("aria-pressed", o === btn ? "true" : "false"); });
        cards.forEach(function (c) {
          var tags = c.getAttribute("data-tags").split(" ");
          c.hidden = !(k === "all" || tags.indexOf(k) !== -1);
        });
      });
      bar.appendChild(btn);
      return btn;
    });

    root.appendChild(bar);
    root.appendChild(list);
  }

  function renderGlossary(root) {
    var lang = langOf();
    root.textContent = "";
    var keys = Object.keys(GLOSSARY).sort(function (a, b) {
      return GLOSSARY[a][lang][0].localeCompare(GLOSSARY[b][lang][0], lang);
    });
    var dl = el("dl", "glossary");
    keys.forEach(function (k) {
      var dt = el("dt", null, GLOSSARY[k][lang][0]);
      dt.id = "term-" + k;
      dl.appendChild(dt);
      dl.appendChild(el("dd", null, GLOSSARY[k][lang][1]));
    });
    root.appendChild(dl);
  }

  function init() {
    var b = document.getElementById("briefs-root");
    if (b) renderBriefs(b);
    var g = document.getElementById("glossary-root");
    if (g) renderGlossary(g);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
