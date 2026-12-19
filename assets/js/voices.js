/* Long Horizon — what the people building this are actually saying.

   Updated roughly twice a week. Rules for anything added here, which exist
   because a misattributed quotation on a public site is a real harm:

     1. Every entry carries a source URL and the date of the statement.
        No source, no entry.
     2. Quote what was said, not what it was reported to mean. If the wording
        cannot be checked against a transcript, filing, recording or the
        speaker's own post, leave it out.
     3. `why` is this site's own reading, not the speaker's. Keep that line
        about what the statement implies for someone holding for decades —
        never a price view, never a recommendation.
     4. Newest first. Old entries stay: the record of what people said before
        an outcome was known is the most useful part of a page like this.

   The page renders from this file in all three languages, so an update
   touches this file alone.
*/

(function () {
  "use strict";

  var UPDATED = "2026-12-09";

  var LABEL = {
    en: { updated: "Last updated", source: "Source", why: "Why a long-horizon holder should care", empty: "No entries yet." },
    ja: { updated: "最終更新", source: "出典", why: "長期保有者にとっての意味", empty: "まだ項目がありません。" },
    ko: { updated: "마지막 업데이트", source: "출처", why: "장기 보유자에게 주는 의미", empty: "아직 항목이 없습니다." }
  };

  /* d = date of the statement (YYYY-MM-DD), t = quote, why = this site's reading */
  var VOICES = [
    {
      d: "2026-12-09",
      who: { en: "Hock Tan", ja: "ホック・タン", ko: "혹 탄" },
      role: { en: "President and CEO, Broadcom", ja: "Broadcom 社長兼CEO", ko: "브로드컴 사장 겸 CEO" },
      where: { en: "Q4 FY2026 earnings call", ja: "2026年度第4四半期 決算説明会", ko: "FY2026 4분기 실적 발표" },
      url: "https://www.investing.com/news/transcripts/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-5077811",
      t: {
        en: "XPU demand has been accelerating, which also drives the growth of our AI networking solutions.",
        ja: "XPUの需要は加速しており、それが当社のAIネットワーキング製品の成長も押し上げている。",
        ko: "XPU 수요가 가속하고 있으며, 이것이 당사 AI 네트워킹 솔루션의 성장도 이끌고 있다."
      },
      why: {
        en: "XPUs are the custom AI chips Broadcom designs for a few very large customers, the same business Marvell describes further down. Tan also said that demand from frontier model customers still exceeds what Broadcom can supply. Two custom-chip suppliers saying the same thing in the same fortnight is a stronger signal than either alone, but both depend on the same small set of buyers, so it is one bet seen twice rather than two independent ones.",
        ja: "XPUは、Broadcomがごく少数の大口顧客向けに設計するカスタムAIチップで、下にあるMarvellの項目と同じ事業です。タン氏は、最先端モデルを開発する顧客の需要がなおBroadcomの供給能力を上回っているとも述べました。カスタムチップの供給元2社が同じ2週間に同じことを言うのは、どちらか1社だけより強いシグナルです。ただし両社とも同じ少数の買い手に依存しているので、独立した2つの賭けではなく、1つの賭けを2回見ているにすぎません。",
        ko: "XPU는 브로드컴이 소수의 초대형 고객을 위해 설계하는 맞춤형 AI 칩으로, 아래 마벨 항목과 같은 사업입니다. 탄은 프런티어 모델 고객의 수요가 여전히 브로드컴의 공급 능력을 넘어선다고도 말했습니다. 맞춤형 칩 공급사 두 곳이 같은 2주 사이에 같은 말을 한 것은 어느 한 곳보다 강한 신호입니다. 다만 둘 다 같은 소수의 구매자에 기대고 있으므로, 독립된 두 베팅이 아니라 하나의 베팅을 두 번 보는 것입니다."
      }
    },
    {
      d: "2026-12-09",
      who: { en: "Dave Zinsner", ja: "デイブ・ジンスナー", ko: "데이브 진스너" },
      role: { en: "CFO, Intel", ja: "Intel 最高財務責任者", ko: "인텔 최고재무책임자" },
      where: { en: "Barclays Global Technology Conference", ja: "バークレイズ・グローバル・テクノロジー・カンファレンス", ko: "바클레이즈 글로벌 테크놀로지 콘퍼런스" },
      url: "https://www.investing.com/news/transcripts/intel-at-barclays-tech-conference-supply-ai-demand-drive-outlook-93CH-5077543",
      t: {
        en: "We are seeing significant demand in CPUs again.",
        ja: "CPUに再び大きな需要が見られる。",
        ko: "CPU에서 다시 상당한 수요가 나타나고 있다."
      },
      why: {
        en: "For three years the AI story has been about accelerators, with ordinary processors treated as an afterthought. Zinsner tied the renewed CPU demand to AI agents and inference, the stage where trained models are put to work, and said Intel had run down its finished CPU inventory. If that holds, AI spending is starting to spread beyond the few accelerator makers into the wider server, which would make the build-out less dependent on any single chip design.",
        ja: "この3年間、AIの話題はアクセラレーターが中心で、通常のプロセッサーは脇役扱いでした。ジンスナー氏は、CPU需要の回復をAIエージェントと推論、つまり学習済みモデルを実際に使う段階に結びつけ、IntelのCPU完成品在庫は減り切ったと述べました。これが続くなら、AI支出は少数のアクセラレーターメーカーからサーバー全体へ広がり始めていることになり、構築が特定のチップ設計に依存する度合いは下がります。",
        ko: "지난 3년간 AI 이야기의 중심은 가속기였고, 일반 프로세서는 뒷전이었습니다. 진스너는 CPU 수요 회복을 AI 에이전트와 추론, 즉 학습된 모델을 실제로 쓰는 단계와 연결했고, 인텔의 CPU 완제품 재고가 바닥났다고 말했습니다. 이것이 지속된다면 AI 지출이 소수의 가속기 업체를 넘어 서버 전체로 퍼지기 시작한 것이고, 그만큼 구축이 특정 칩 설계 하나에 덜 의존하게 됩니다."
      }
    },
    {
      d: "2026-12-02",
      who: { en: "Marc Benioff", ja: "マーク・ベニオフ", ko: "마크 베니오프" },
      role: { en: "Chair, CEO and co-founder, Salesforce", ja: "Salesforce 会長兼CEO・共同創業者", ko: "세일즈포스 회장 겸 CEO, 공동 창업자" },
      where: { en: "Q3 FY2027 earnings call", ja: "2027年度第3四半期 決算説明会", ko: "FY2027 3분기 실적 발표" },
      url: "https://www.fool.com/earnings/call-transcripts/2026/12/03/salesforce-crm-q3-2027-earnings-call-transcript/",
      t: {
        en: "Bookings for AI products in Q3 were up 180% year-over-year, and Flex Credits consumed were nearly up 150% quarter-over-quarter.",
        ja: "第3四半期のAI製品の受注は前年比180%増、消費されたFlex Creditsは前四半期比でほぼ150%増だった。",
        ko: "3분기 AI 제품 수주는 전년 대비 180% 늘었고, 소비된 Flex Credits는 전 분기 대비 거의 150% 늘었다."
      },
      why: {
        en: "Most entries here come from companies that sell chips, servers or cloud capacity. Salesforce is one step further along: it sells AI software to businesses, and Flex Credits are what customers spend when they actually use it. Usage, not just purchase, is the kind of evidence the chip makers' forecasts ultimately depend on. One quarter of fast growth from a small base proves little on its own; what matters is whether it keeps compounding.",
        ja: "ここに並ぶ発言の多くは、チップやサーバー、クラウドの計算能力を売る会社のものです。Salesforceはその一歩先で、企業にAIソフトウェアを売っています。Flex Creditsは顧客が実際に使ったときに支払う分です。購入だけでなく利用こそ、チップメーカーの予測が最終的に頼る証拠です。小さな基盤からの1四半期の急成長だけでは多くを証明しません。大事なのは、それが積み重なり続けるかどうかです。",
        ko: "여기 실린 발언 대부분은 칩, 서버, 클라우드 용량을 파는 회사에서 나왔습니다. 세일즈포스는 그보다 한 단계 뒤에서 기업에 AI 소프트웨어를 팝니다. Flex Credits는 고객이 실제로 사용할 때 쓰는 금액입니다. 구매가 아니라 사용이야말로 칩 업체들의 전망이 결국 기대는 증거입니다. 작은 기반에서 나온 한 분기의 빠른 성장만으로는 많은 것을 증명하지 못합니다. 중요한 것은 그것이 계속 쌓이느냐입니다."
      }
    },
    {
      d: "2026-12-01",
      who: { en: "Mark Papermaster", ja: "マーク・ペーパーマスター", ko: "마크 페이퍼마스터" },
      role: { en: "CTO, AMD", ja: "AMD 最高技術責任者", ko: "AMD 최고기술책임자" },
      where: { en: "UBS Global Technology and AI Conference", ja: "UBSグローバル・テクノロジー&AIカンファレンス", ko: "UBS 글로벌 테크놀로지 & AI 콘퍼런스" },
      url: "https://stockanalysis.com/stocks/amd/transcripts/805812-30th-annual-ubs-global-technology-and-ai-conference/",
      t: {
        en: "I have always used the phrase insatiable demand for more compute.",
        ja: "私はずっと「計算能力への飽くなき需要」という言葉を使ってきた。",
        ko: "나는 늘 '컴퓨팅에 대한 끝없는 수요'라는 표현을 써 왔다."
      },
      why: {
        en: "Papermaster said this when asked whether customers had pulled back on their plans for 2028, and he said he was not seeing a dent. A seller describing demand as insatiable is what you would expect at any point in a cycle, so the phrase carries little weight by itself. It is worth keeping as a marker: if orders do slow, this is the wording to measure that against.",
        ja: "ペーパーマスター氏は、顧客が2028年の計画を縮小したかと問われてこう述べ、影響は見えていないと答えました。売り手が需要を「飽くなき」と表現するのは、サイクルのどの時点でも予想されることで、この言葉だけではあまり重みはありません。それでも目印として残しておく価値があります。注文が鈍ったとき、比べるべきはこの言葉です。",
        ko: "페이퍼마스터는 고객들이 2028년 계획을 줄였느냐는 질문에 이렇게 말하며 흔들림이 보이지 않는다고 답했습니다. 판매자가 수요를 '끝없다'고 표현하는 것은 사이클의 어느 시점에서든 예상되는 일이라, 이 말만으로는 무게가 크지 않습니다. 그래도 표지로 남겨 둘 가치가 있습니다. 주문이 둔화된다면 비교해야 할 것이 바로 이 표현입니다."
      }
    },
    {
      d: "2026-12-01",
      who: { en: "Matt Murphy", ja: "マット・マーフィー", ko: "맷 머피" },
      role: { en: "Chairman and CEO, Marvell", ja: "Marvell 会長兼CEO", ko: "마벨 회장 겸 CEO" },
      where: { en: "Q3 FY2027 earnings call", ja: "2027年度第3四半期 決算説明会", ko: "FY2027 3분기 실적 발표" },
      url: "https://earningscalls.dev/transcripts/marvell-technology-inc_mrvl_earnings_call_transcript_2026-12-01",
      t: {
        en: "Our fiscal 2028 revenue outlook is now above $22 billion, reflecting year-over-year growth of more than 80%.",
        ja: "2028年度の売上見通しは現在220億ドル超で、前年比80%を超える成長を反映している。",
        ko: "2028 회계연도 매출 전망은 이제 220억 달러 이상으로, 전년 대비 80% 넘는 성장을 반영한다."
      },
      why: {
        en: "Marvell designs custom chips for the largest cloud companies, and Murphy said on the same call that its customers include all four big US ones. A forecast this steep depends on a handful of buyers continuing to spend. He also said the plan already assumes their spending growth slows. Read that alongside the Alphabet, Microsoft and Amazon entries below: a supplier's outlook is only as durable as its few customers' budgets, and those budgets are set one year at a time.",
        ja: "Marvellは大手クラウド企業向けにカスタムチップを設計する会社で、マーフィー氏は同じ説明会で、米国の大手4社すべてが顧客だと述べました。これほど急な予測は、ごく少数の買い手が支出を続けることにかかっています。同氏は、計画はすでに顧客の支出の伸びが鈍ることを前提にしているとも述べました。下のAlphabet、Microsoft、Amazonの項目と並べて読んでください。供給側の見通しは、少数の顧客の予算と同じだけしか持続せず、その予算は1年ごとに決められます。",
        ko: "마벨은 대형 클라우드 기업을 위한 맞춤형 칩을 설계하는 회사로, 머피는 같은 실적 발표에서 미국 4대 기업이 모두 고객이라고 말했습니다. 이렇게 가파른 전망은 소수의 구매자가 계속 돈을 쓰는 데 달려 있습니다. 그는 계획이 이미 고객들의 지출 증가세가 둔화하는 것을 전제로 한다고도 말했습니다. 아래 알파벳, 마이크로소프트, 아마존 항목과 나란히 읽으십시오. 공급자의 전망은 소수 고객의 예산만큼만 지속되고, 그 예산은 한 해씩 정해집니다."
      }
    },
    {
      d: "2026-11-24",
      who: { en: "Jeff Clarke", ja: "ジェフ・クラーク", ko: "제프 클라크" },
      role: { en: "Vice Chairman and COO, Dell", ja: "Dell 副会長兼COO", ko: "델 부회장 겸 COO" },
      where: { en: "Q3 FY2027 earnings call, prepared remarks", ja: "2027年度第3四半期 決算説明会(事前原稿)", ko: "FY2027 3분기 실적 발표(사전 원고)" },
      url: "https://investors.delltechnologies.com/_assets/_ac8eb2555e5a0153972bd8852ad15163/delltechnologies/db/3595/34778/prepared_remarks/Q3_FY27_Prepared_Remarks.pdf",
      t: {
        en: "We exited the quarter with a record $132.3 billion of AI server backlog.",
        ja: "当四半期は、過去最高となる1,323億ドルのAIサーバー受注残を抱えて終えた。",
        ko: "이번 분기를 사상 최대인 1,323억 달러의 AI 서버 수주잔고로 마쳤다."
      },
      why: {
        en: "A backlog is orders not yet delivered or paid for, so its value depends on who placed them. In the same remarks Dell named its customers as neoclouds, sovereigns and enterprises, and said it sometimes finances customers from purchase order until their clusters go live. Neoclouds are companies like CoreWeave (below), which said two weeks earlier what it pays to borrow. A record backlog is real demand. How much of it is paid for with borrowed money is the question that decides how it holds up if credit tightens.",
        ja: "受注残とはまだ納品も支払いも済んでいない注文で、その価値は誰が発注したかで決まります。同じ原稿でDellは顧客をネオクラウド、政府系、企業と挙げ、発注からクラスター稼働までの間、顧客に融資することもあると述べました。ネオクラウドとは下のCoreWeaveのような会社で、同社は2週間前に借入コストについて語っていました。過去最高の受注残は本物の需要です。そのうちどれだけが借りたお金で支払われるのかが、信用が引き締まったときに持ちこたえるかどうかを決める問いです。",
        ko: "수주잔고는 아직 납품도 결제도 되지 않은 주문이므로, 그 가치는 누가 주문했느냐에 달려 있습니다. 같은 원고에서 델은 고객을 네오클라우드, 정부 계열, 기업으로 꼽았고, 주문부터 클러스터 가동까지 고객에게 자금을 대기도 한다고 밝혔습니다. 네오클라우드는 아래 코어위브 같은 회사로, 이 회사는 2주 전 차입 비용에 대해 말했습니다. 사상 최대 수주잔고는 실제 수요입니다. 그중 얼마가 빌린 돈으로 치러지는지가 신용이 조여질 때 버틸 수 있는지를 가르는 질문입니다."
      }
    },
    {
      d: "2026-11-17",
      who: { en: "Colette Kress", ja: "コレット・クレス", ko: "콜레트 크레스" },
      role: { en: "Interim CEO and CFO, Nvidia", ja: "Nvidia 暫定CEO兼CFO", ko: "엔비디아 임시 CEO 겸 CFO" },
      where: { en: "Q3 FY2027 earnings call", ja: "2027年度第3四半期 決算説明会", ko: "FY2027 3분기 실적 발표" },
      url: "https://www.fool.com/earnings/call-transcripts/2026/11/18/nvidia-nvda-q3-2027-earnings-call-transcript/",
      t: {
        en: "Our demand is accelerating. Our supply is growing.",
        ja: "当社の需要は加速している。供給も増えている。",
        ko: "우리의 수요는 가속하고 있다. 공급도 늘고 있다."
      },
      why: {
        en: "The first Nvidia call without Jensen Huang, who resigned days earlier; the chairman opened the call by saying so. The three Huang entries below stay as they were, dated to when he said them. The message did not change with the speaker. For a long holder that is the useful part: a business this size runs on contracts and supply chains that do not turn over with one person. Whether supply growing to meet demand also brings the inversion he predicted on 23 September is the thing to watch.",
        ja: "ジェンスン・ファン氏が数日前に辞任してから初めてのNvidiaの決算説明会で、会長が冒頭でそのことを伝えました。下にあるファン氏の3つの項目は、発言した日付のまま残しています。話し手が変わってもメッセージは変わりませんでした。長期保有者にとって有益なのはそこです。この規模の事業は、1人の交代では入れ替わらない契約とサプライチェーンで動いています。供給が需要に追いつくことが、同氏が9月23日に予測した需給の逆転につながるかどうかが、注視すべき点です。",
        ko: "젠슨 황이 며칠 전 사임한 뒤 처음 열린 엔비디아 실적 발표로, 의장이 첫머리에서 이를 알렸습니다. 아래에 있는 황의 세 항목은 그가 말한 날짜 그대로 둡니다. 말하는 사람이 바뀌어도 메시지는 바뀌지 않았습니다. 장기 보유자에게 유용한 점이 바로 그것입니다. 이 규모의 사업은 한 사람이 바뀐다고 뒤바뀌지 않는 계약과 공급망으로 움직입니다. 공급이 수요를 따라잡는 것이 그가 9월 23일에 예측한 수급 역전으로 이어질지가 지켜볼 점입니다."
      }
    },
    {
      d: "2026-11-12",
      who: { en: "Chuck Robbins", ja: "チャック・ロビンス", ko: "척 로빈스" },
      role: { en: "CEO, Cisco", ja: "Cisco CEO", ko: "시스코 CEO" },
      where: { en: "FY2027 Q1 earnings call, asked about data-centre build-outs in 2028 and beyond", ja: "2027年度第1四半期 決算説明会(2028年以降のデータセンター建設について問われて)", ko: "FY2027 1분기 실적 발표(2028년 이후 데이터센터 건설에 대한 질문에 답하며)" },
      url: "https://www.fool.com/earnings/call-transcripts/2026/11/13/cisco-csco-q1-2027-earnings-call-transcript/",
      t: {
        en: "I think given the demand that we see today, these data centers are going to get built.",
        ja: "今見えている需要を考えれば、これらのデータセンターは建てられることになると思う。",
        ko: "오늘 우리가 보는 수요를 감안하면 이 데이터센터들은 지어질 것이라고 생각한다."
      },
      why: {
        en: "Note the reasoning: today's demand is the evidence offered for buildings that will open in 2028 and later. That is how every capital cycle looks from the inside. Each forecast rests on current orders, and the companies giving them are paid when those orders hold. On the same call he acknowledged \"a lot of political dynamics\" around data centres. For a long holder, the useful exercise is to keep this line and compare it in 2028 with what was actually switched on.",
        ja: "論理に注目してください。2028年以降に稼働する建物の根拠として示されているのは、今日の需要です。設備投資のサイクルは、内側からはいつもこう見えます。どの予測も現在の受注に基づいており、予測を出す会社は、その受注が続くことで収入を得ます。同じ説明会で彼は、データセンターをめぐって「多くの政治的な力学」があることも認めました。長期保有者にとって有益なのは、この一言を残しておき、2028年に実際に何が稼働したかと比べることです。",
        ko: "논리에 주목하십시오. 2028년 이후 가동될 건물의 근거로 제시된 것은 오늘의 수요입니다. 설비투자 사이클은 안에서 보면 늘 이렇게 보입니다. 모든 예측이 현재의 주문에 기대고 있고, 예측을 내놓는 회사는 그 주문이 이어질 때 돈을 법니다. 같은 실적 발표에서 그는 데이터센터를 둘러싼 \"많은 정치적 역학\"도 인정했습니다. 장기 보유자에게 유용한 것은 이 한마디를 남겨 두었다가 2028년에 실제로 무엇이 가동됐는지와 비교하는 일입니다."
      }
    },
    {
      d: "2026-11-10",
      who: { en: "Michael Intrator", ja: "マイケル・イントレーター", ko: "마이클 인트레이터" },
      role: { en: "CEO, CoreWeave", ja: "CoreWeave CEO", ko: "코어위브 CEO" },
      where: { en: "Q3 2026 earnings call", ja: "2026年第3四半期 決算説明会", ko: "2026년 3분기 실적 발표" },
      url: "https://www.fool.com/earnings/call-transcripts/2026/11/10/coreweave-crwv-q3-2026-earnings-call-transcript/",
      t: {
        en: "Looking ahead, we will not use the unsecured debt market to fund our business at current yields.",
        ja: "今後、現在の利回り水準では、無担保の債券市場を事業の資金調達に使うことはない。",
        ko: "앞으로 현재 수익률 수준에서는 무담보 채권 시장을 사업 자금 조달에 쓰지 않을 것이다."
      },
      why: {
        en: "Most of this page is about demand. This entry is about the price of money. CoreWeave rents out AI computing and borrows heavily to build it. On the same call it gave its average cost of debt as 7.9% and said it has ten times more qualified demand than capacity through 2027. A business can have more customers than it can serve and still be squeezed by what it pays to borrow. That is the warning in Musk's entry of 13 October (below), and here it shows up in what lenders charge.",
        ja: "このページの大半は需要の話ですが、この項目はお金の値段の話です。CoreWeaveはAI向けの計算資源を貸し出す会社で、その設備を多額の借り入れで建てています。同じ説明会で、借入の平均コストは7.9%、2027年末までの適格な需要は供給能力の10倍あると述べました。対応しきれないほど顧客がいても、借入のコストに締め付けられることはあります。10月13日のマスク氏の項目(下)の警告が、ここでは貸し手が求める金利という形で表れています。",
        ko: "이 페이지 대부분은 수요 이야기지만, 이 항목은 돈의 가격에 관한 것입니다. 코어위브는 AI용 연산 자원을 빌려주는 회사이고, 그 설비를 큰 차입으로 짓습니다. 같은 실적 발표에서 평균 차입 비용은 7.9%이고 2027년 말까지의 적격 수요가 공급 능력의 10배라고 밝혔습니다. 감당하지 못할 만큼 고객이 많아도 빌리는 비용에 짓눌릴 수 있습니다. 10월 13일 머스크 항목(아래)의 경고가 여기서는 빌려주는 쪽이 요구하는 금리의 형태로 나타납니다."
      }
    },
    {
      d: "2026-11-04",
      who: { en: "Rene Haas", ja: "レネ・ハース", ko: "르네 하스" },
      role: { en: "CEO, Arm", ja: "Arm CEO", ko: "Arm CEO" },
      where: { en: "FY2027 Q2 earnings call", ja: "2027年度第2四半期 決算説明会", ko: "FY2027 2분기 실적 발표" },
      url: "https://www.fool.com/earnings/call-transcripts/2026/11/05/arm-holdings-arm-q2-2027-earnings-call-transcript/",
      t: {
        en: "Power availability makes performance and efficiency even more important.",
        ja: "電力が手に入るかどうかが、性能と効率をさらに重要にしている。",
        ko: "전력을 확보할 수 있느냐가 성능과 효율을 더욱 중요하게 만든다."
      },
      why: {
        en: "Several entries on this page point the same way: the limit on the build-out is shifting from chips to electricity. When power is the scarce input, the chip that does more work per watt wins, and so do the businesses that generate, move and manage the power. Haas runs a company that sells efficiency, so he has a reason to say this. The point still stands on its own: grids are built over decades, and that pace sets the pace for everything plugged into them.",
        ja: "このページのいくつかの項目が同じ方向を指しています。建設の制約は半導体から電力へ移りつつあるということです。電力が希少な投入物になれば、1ワットあたりの仕事量が多いチップが勝ち、電力を作り、送り、管理する事業も勝ちます。ハース氏は効率を売る会社を率いているので、こう言う理由があります。それでもこの指摘自体は成り立ちます。送電網は数十年かけて作られ、その速さが、そこにつながるすべての速さを決めます。",
        ko: "이 페이지의 여러 항목이 같은 방향을 가리킵니다. 건설의 제약이 반도체에서 전력으로 옮겨 가고 있다는 것입니다. 전력이 희소한 투입물이 되면 와트당 더 많은 일을 하는 칩이 이기고, 전력을 만들고 보내고 관리하는 사업도 이깁니다. 하스는 효율을 파는 회사를 이끌고 있으니 이렇게 말할 이유가 있습니다. 그래도 이 지적 자체는 유효합니다. 송전망은 수십 년에 걸쳐 지어지고, 그 속도가 거기에 연결되는 모든 것의 속도를 정합니다."
      }
    },
    {
      d: "2026-11-03",
      who: { en: "Lisa Su", ja: "リサ・スー", ko: "리사 수" },
      role: { en: "CEO, AMD", ja: "AMD CEO", ko: "AMD CEO" },
      where: { en: "Q3 2026 earnings call", ja: "2026年第3四半期 決算説明会", ko: "2026년 3분기 실적 발표" },
      url: "https://stockanalysis.com/stocks/amd/transcripts/724028-q3-2026/",
      t: {
        en: "We now expect Data Center segment revenue growth to accelerate in the fourth quarter and full-year segment revenue to more than double from 2025.",
        ja: "データセンター部門の売上成長は第4四半期に加速し、通期の部門売上は2025年から2倍以上になると現在は見込んでいる。",
        ko: "이제 데이터센터 부문 매출 성장이 4분기에 가속하고, 연간 부문 매출은 2025년보다 두 배 이상이 될 것으로 예상한다."
      },
      why: {
        en: "The third entry from the same person on this page, and the tone has not cooled since August (below). On the same call, answering a question about personal computers, she said AMD plans for that market to be down by a double-digit percentage in 2027. One company, two businesses, opposite directions. A single headline about \"chip demand\" can hide that split, and a long holder of a broad fund owns both sides of it.",
        ja: "このページで同じ人物の3つ目の発言で、8月(下)以来、その調子は冷めていません。同じ説明会でパソコンに関する質問に答えた際には、2027年のその市場は2桁%の縮小を前提に計画していると述べました。1つの会社に、逆方向に動く2つの事業があるということです。「半導体需要」という1つの見出しはその分かれ目を隠しがちで、幅広いファンドを長期で持つ人はその両側を持っています。",
        ko: "이 페이지에서 같은 인물의 세 번째 발언이며, 8월(아래) 이후 그 어조는 식지 않았습니다. 같은 실적 발표에서 PC에 관한 질문에 답하면서 그는 2027년 그 시장이 두 자릿수 퍼센트 줄어드는 것을 전제로 계획하고 있다고 말했습니다. 한 회사 안에 반대 방향으로 움직이는 두 사업이 있다는 뜻입니다. '반도체 수요'라는 하나의 헤드라인은 그 갈림길을 가리기 쉽고, 폭넓은 펀드를 오래 보유하는 사람은 그 양쪽을 모두 갖고 있습니다."
      }
    },
    {
      d: "2026-10-29",
      who: { en: "Andy Jassy", ja: "アンディ・ジャシー", ko: "앤디 재시" },
      role: { en: "CEO, Amazon", ja: "Amazon CEO", ko: "아마존 CEO" },
      where: { en: "Q3 2026 earnings call", ja: "2026年第3四半期 決算説明会", ko: "2026년 3분기 실적 발표" },
      url: "https://stockanalysis.com/stocks/amzn/transcripts/720308-q3-2026/",
      t: {
        en: "As we launch new generations of chips, demand for prior generations remains strong.",
        ja: "新しい世代のチップを投入しても、前世代への需要は強いままだ。",
        ko: "새로운 세대의 칩을 내놓아도 이전 세대에 대한 수요는 여전히 강하다."
      },
      why: {
        en: "This answers the quietest question in the build-out: how fast the chips lose their value. If older chips stay in demand after newer ones arrive, the hundreds of billions spent on them earn for longer than a short replacement cycle would allow. If that changes, the same spending turns into faster write-downs. Amazon expects about $220 billion of cash capex this year. How long its older chips keep earning is one of the things to watch.",
        ja: "これはこの建設で最も語られない問い、つまりチップがどれだけ速く価値を失うかへの答えです。新しいチップが出た後も古いチップに需要があるなら、それに費やした数千億ドルは、短い買い替えサイクルを前提にした場合より長く稼ぎます。その状況が変われば、同じ支出がより速い減損に変わります。Amazonは今年の設備投資(現金ベース)を約2,200億ドルと見込んでいます。古いチップがどれだけ長く稼ぎ続けるかは、注視すべき点の一つです。",
        ko: "이것은 이 건설에서 가장 덜 이야기되는 질문, 즉 칩이 얼마나 빨리 가치를 잃는가에 대한 답입니다. 새 칩이 나온 뒤에도 옛 칩에 수요가 있다면, 거기에 쓴 수천억 달러는 짧은 교체 주기를 전제할 때보다 더 오래 돈을 법니다. 그 상황이 바뀌면 같은 지출이 더 빠른 상각으로 바뀝니다. 아마존은 올해 현금 기준 설비투자를 약 2,200억 달러로 예상합니다. 옛 칩이 얼마나 오래 돈을 버는지가 지켜볼 점 가운데 하나입니다."
      }
    },
    {
      d: "2026-10-28",
      who: { en: "Satya Nadella", ja: "サティア・ナデラ", ko: "사티아 나델라" },
      role: { en: "CEO, Microsoft", ja: "Microsoft CEO", ko: "마이크로소프트 CEO" },
      where: { en: "FY2027 Q1 earnings call", ja: "2027年度第1四半期 決算説明会", ko: "FY2027 1분기 실적 발표" },
      url: "https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1",
      t: {
        en: "I have never been more confident in the long-term returns on our investments.",
        ja: "当社の投資の長期的なリターンについて、これほど確信を持ったことはない。",
        ko: "우리 투자의 장기 수익에 대해 이렇게 확신해 본 적이 없다."
      },
      why: {
        en: "Confidence is not a return, and a chief executive rarely says anything else about his own spending. What makes the line worth keeping is its date. It sits on the record beside Alphabet's 10% fall the same evening (below). The long-term returns he names will show up, or not, in Microsoft's results over the coming years, and this page will still hold what was said before they were known.",
        ja: "確信はリターンではなく、自社の支出について経営者がそれ以外のことを言うことはまずありません。この一言を残す価値はその日付にあります。同じ夜にAlphabetの株価が10%下落したこと(下)と並んで記録に残ります。彼が語る長期リターンが実現するかどうかは今後数年のMicrosoftの決算に表れ、このページには結果が分かる前に何が言われたかが残り続けます。",
        ko: "확신은 수익이 아니며, 경영자가 자기 회사의 지출에 대해 다른 말을 하는 경우는 드뭅니다. 이 한마디를 남길 가치는 그 날짜에 있습니다. 같은 날 저녁 알파벳 주가가 10% 떨어진 일(아래)과 나란히 기록에 남습니다. 그가 말한 장기 수익이 실현될지는 앞으로 몇 년간 마이크로소프트의 실적에 드러날 것이고, 이 페이지에는 결과가 알려지기 전에 무엇이 말해졌는지가 남습니다."
      }
    },
    {
      d: "2026-10-28",
      who: { en: "Anat Ashkenazi", ja: "アナト・アシュケナジ", ko: "아낫 아슈케나지" },
      role: { en: "CFO, Alphabet", ja: "Alphabet CFO", ko: "알파벳 CFO" },
      where: { en: "Q3 2026 earnings call", ja: "2026年第3四半期 決算説明会", ko: "2026년 3분기 실적 발표" },
      url: "https://www.investing.com/news/transcripts/earnings-call-transcript-alphabet-q3-2026-profit-miss-sparks-10-afterhours-drop-93CH-4981037",
      t: {
        en: "We continue to expect our CapEx to increase significantly in 2027 and will provide further details on our Q4 call.",
        ja: "2027年の設備投資は引き続き大幅に増加する見込みで、詳細は第4四半期の説明会でお知らせする。",
        ko: "2027년 설비투자는 계속해서 크게 늘어날 것으로 예상하며, 자세한 내용은 4분기 실적 발표에서 알려 드리겠다."
      },
      why: {
        en: "This year's spending is already guided at $195 to $205 billion, and the chief financial officer says next year's will be significantly higher. The shares fell about 10% after hours on a profit miss the same evening. This is the other side of the supplier entries below. Every dollar ASML, TSMC and Lam expect to receive is a dollar a company like this has to spend first, and its shareholders wait for the return.",
        ja: "今年の設備投資はすでに1,950億〜2,050億ドルと示されており、CFOは来年はそれを大きく上回ると言っています。同じ夜、利益が予想に届かず株価は時間外で約10%下落しました。これは下にある供給側の項目の裏面です。ASML、TSMC、ラムリサーチが受け取ると見込む1ドルは、こうした会社が先に支払わなければならない1ドルであり、その株主はリターンを待つ側にいます。",
        ko: "올해 설비투자는 이미 1,950억~2,050억 달러로 제시되어 있고, CFO는 내년은 그보다 크게 늘어난다고 말합니다. 같은 날 저녁 이익이 예상에 못 미치면서 주가는 시간외에서 약 10% 떨어졌습니다. 이것은 아래 공급자 항목들의 뒷면입니다. ASML, TSMC, 램리서치가 받을 것으로 기대하는 1달러는 이런 회사가 먼저 써야 하는 1달러이고, 그 주주들은 수익을 기다리는 쪽에 있습니다."
      }
    },
    {
      d: "2026-10-21",
      who: { en: "Mark Zuckerberg", ja: "マーク・ザッカーバーグ", ko: "마크 저커버그" },
      role: { en: "CEO, Meta", ja: "Meta CEO", ko: "메타 CEO" },
      where: { en: "Q3 2026 earnings call", ja: "2026年第3四半期 決算説明会", ko: "2026년 3분기 실적 발표" },
      url: "https://www.fool.com/earnings/call-transcripts/2026/10/21/meta-meta-q3-2026-earnings-call-transcript/",
      t: {
        en: "A fundamental feature of our business is that we have many good uses for this compute.",
        ja: "当社の事業の根本的な特徴は、この計算資源に多くの有益な使い道があることだ。",
        ko: "우리 사업의 근본적인 특징은 이 연산 자원을 쓸 좋은 곳이 많다는 점이다."
      },
      why: {
        en: "This is the standard answer to the overbuilding question: if one use disappoints, the capacity moves to another. It is a reasonable argument and also an untested one at this scale. Meta guided $135 to $145 billion of spending for 2026 on the same call. Whether the other uses earn enough on that sum is something only later results can show.",
        ja: "これは過剰投資の懸念に対する定番の答えです。ある用途が期待外れでも、別の用途に計算資源を回せるという主張です。筋の通った議論ですが、この規模ではまだ試されていません。Metaは同じ説明会で2026年の設備投資を1,350億〜1,450億ドルと示しました。別の用途がその金額に見合う稼ぎを生むかどうかは、今後の決算でしか分かりません。",
        ko: "이것은 과잉 투자 우려에 대한 표준적인 답입니다. 한 용도가 기대에 못 미쳐도 다른 용도로 연산 자원을 돌릴 수 있다는 주장입니다. 합리적인 논리지만 이 규모에서는 아직 검증되지 않았습니다. 메타는 같은 실적 발표에서 2026년 설비투자를 1,350억~1,450억 달러로 제시했습니다. 다른 용도들이 그 금액에 걸맞은 수익을 낼지는 앞으로의 실적만이 보여 줄 수 있습니다."
      }
    },
    {
      d: "2026-10-21",
      who: { en: "Elon Musk", ja: "イーロン・マスク", ko: "일론 머스크" },
      role: { en: "CEO, Tesla", ja: "Tesla CEO", ko: "테슬라 CEO" },
      where: { en: "Q3 2026 earnings call, on Tesla's planned chip factory", ja: "2026年第3四半期 決算説明会(Teslaの半導体工場計画について)", ko: "2026년 3분기 실적 발표(테슬라의 반도체 공장 계획에 대해)" },
      url: "https://www.fool.com/earnings/call-transcripts/2026/10/22/tesla-tsla-q3-2026-earnings-call-transcript/",
      t: {
        en: "It's certainly in the tens of billions for Terafab.",
        ja: "Terafabには確実に数百億ドル規模がかかる。",
        ko: "Terafab에는 분명히 수백억 달러 규모가 든다."
      },
      why: {
        en: "Eight days after warning on X that raising money for complex hardware is not the same as building it (below), the same person put a price on building it himself. On the same call he said the first test chip would come \"around May or June\", just to see whether the factory can make one at all. A car company now plans to spend like a chipmaker. Its shareholders take on the long lead times and execution risk of fabrication, and the payoff, if any, comes years later.",
        ja: "複雑なハードウェアのための資金調達と建設は別物だとXで警告した8日後(下)、同じ人物が自ら建設する費用に数字を付けました。同じ説明会では、最初の試作チップは工場がそもそもチップを作れるかを確かめるためのもので「5月か6月ごろ」になると述べています。自動車会社が半導体メーカーのような支出を計画しているということです。株主は半導体製造に伴う長いリードタイムと実行リスクを引き受けることになり、見返りがあるとしても何年も先です。",
        ko: "복잡한 하드웨어를 위한 자금 조달과 실제 건설은 다르다고 X에서 경고한 지 8일 뒤(아래), 같은 인물이 직접 짓는 비용에 숫자를 붙였습니다. 같은 실적 발표에서 그는 첫 시험 칩은 공장이 칩을 만들 수 있는지부터 확인하기 위한 것으로 \"5월이나 6월쯤\" 나온다고 했습니다. 자동차 회사가 반도체 업체처럼 돈을 쓸 계획이라는 뜻입니다. 주주는 반도체 제조의 긴 리드타임과 실행 위험을 떠안게 되고, 보상이 있다 해도 몇 년 뒤입니다."
      }
    },
    {
      d: "2026-10-21",
      who: { en: "Tim Archer", ja: "ティム・アーチャー", ko: "팀 아처" },
      role: { en: "CEO, Lam Research", ja: "ラムリサーチ CEO", ko: "램리서치 CEO" },
      where: { en: "Earnings call, quarter ended September 2026", ja: "2026年9月期四半期 決算説明会", ko: "2026년 9월 분기 실적 발표" },
      url: "https://www.investing.com/news/transcripts/earnings-call-transcript-lam-research-tops-q1-2026-estimates-shares-fall-93CH-4964322",
      t: {
        en: "Our preliminary 2027 WFE outlook is for more than $200 billion of spending.",
        ja: "2027年のWFE(ウエハー製造装置)市場の暫定見通しは、2,000億ドル超の支出だ。",
        ko: "2027년 WFE(웨이퍼 제조 장비) 시장에 대한 잠정 전망은 2,000억 달러 이상의 지출이다."
      },
      why: {
        en: "This is the spending on chipmaking machines across the whole industry, up from the mid-$150 billions he expects for this year. It is the ASML and TSMC entries below turned into a number. A step that size is a forecast of the build-out continuing, made by a company paid when it does. The shares fell after hours on the results even so, which is a reminder that a bigger market and a better return on a share bought today are different claims.",
        ja: "これは業界全体の半導体製造装置への支出で、同氏が今年について見込む1,500億ドル台半ばから増える計算です。下のASMLとTSMCの項目を数字にしたものと言えます。これほどの伸びは建設が続くという予測であり、それが続けば収入を得る会社による予測です。それでも決算発表後の時間外取引で株価は下がりました。市場が大きくなることと、今日買った株のリターンが良くなることは別の主張だということを思い出させます。",
        ko: "이것은 업계 전체의 반도체 제조 장비 지출로, 그가 올해로 예상하는 1,500억 달러대 중반에서 늘어나는 셈입니다. 아래 ASML과 TSMC 항목을 숫자로 바꾼 것이라 할 수 있습니다. 이만한 증가는 건설이 계속된다는 예측이고, 그렇게 되면 돈을 버는 회사의 예측입니다. 그런데도 실적 발표 뒤 시간외 거래에서 주가는 떨어졌습니다. 시장이 커지는 것과 오늘 산 주식의 수익률이 좋아지는 것은 서로 다른 주장이라는 점을 일깨워 줍니다."
      }
    },
    {
      d: "2026-10-15",
      who: { en: "C.C. Wei", ja: "C.C. ウェイ(魏哲家)", ko: "C.C. 웨이" },
      role: { en: "Chairman and CEO, TSMC", ja: "TSMC 会長兼CEO", ko: "TSMC 회장 겸 CEO" },
      where: { en: "Q3 2026 earnings call", ja: "2026年第3四半期 決算説明会", ko: "2026년 3분기 실적 발표" },
      url: "https://www.fool.com/earnings/call-transcripts/2026/10/15/tsmc-tsm-q3-2026-earnings-call-transcript/",
      t: {
        en: "The demand actually is still far above our capability today to supply.",
        ja: "実のところ、需要はいまも当社の現在の供給能力を大きく上回っている。",
        ko: "사실 수요는 여전히 오늘날 우리의 공급 능력을 크게 웃돌고 있다."
      },
      why: {
        en: "Set it beside the Nvidia entry of 23 September below, where the buyer of these chips said supply and demand will one day invert. Here the maker says that day has not come. Both can be true. When asked on the same call how TSMC avoids overbuilding, Wei listed what it watches, including its customers' spending and power supply, rather than saying the risk was absent. A shortage is the moment capacity gets ordered, and capacity ordered in a shortage is what arrives after it.",
        ja: "下の9月23日のNvidiaの項目と並べて読んでください。チップの買い手はいつか需給が逆転すると言い、ここでは作り手がその日はまだ来ていないと言っています。どちらも成り立ちます。同じ説明会で過剰投資をどう避けるかと問われたウェイ氏は、リスクがないとは言わず、顧客の設備投資や電力供給など注視している項目を挙げました。品不足は設備が発注される瞬間であり、品不足のさなかに発注された設備は、品不足が終わった後に届きます。",
        ko: "아래 9월 23일 엔비디아 항목과 나란히 읽으십시오. 칩을 사는 쪽은 언젠가 수급이 뒤집힌다고 했고, 여기서 만드는 쪽은 그날이 아직 오지 않았다고 말합니다. 둘 다 사실일 수 있습니다. 같은 실적 발표에서 과잉 투자를 어떻게 피하느냐는 질문에 웨이는 위험이 없다고 하지 않고, 고객의 설비투자와 전력 공급 등 지켜보는 항목을 열거했습니다. 품귀는 설비가 발주되는 순간이고, 품귀 속에 발주된 설비는 품귀가 끝난 뒤에 도착합니다."
      }
    },
    {
      d: "2026-10-14",
      who: { en: "Christophe Fouquet", ja: "クリストフ・フーケ", ko: "크리스토프 푸케" },
      role: { en: "CEO, ASML", ja: "ASML CEO", ko: "ASML CEO" },
      where: { en: "Q3 2026 earnings call", ja: "2026年第3四半期 決算説明会", ko: "2026년 3분기 실적 발표" },
      url: "https://www.fool.com/earnings/call-transcripts/2026/10/14/asml-asml-q3-2026-earnings-call-transcript/",
      t: {
        en: "Customers are also expressing interest in placing orders for 2029 and even 2030.",
        ja: "顧客は2029年、さらには2030年向けの発注にも関心を示している。",
        ko: "고객들은 2029년, 심지어 2030년분 주문에도 관심을 보이고 있다."
      },
      why: {
        en: "ASML makes the machines that make the chips, so it sits furthest upstream of anyone on this page, and its order book is where a change in plans shows first. Interest in orders four years out says chipmakers expect the build-out to last. It is still interest, not orders, and an order placed in a shortage can be cancelled in a glut. The thing to watch in later quarters is whether that interest turns into bookings.",
        ja: "ASMLはチップを作る装置を作る会社で、このページの誰よりも上流にいます。計画の変化が最初に表れるのはこの会社の受注です。4年先の発注への関心は、半導体メーカーがこの建設が続くと見ていることを示します。ただしそれはまだ関心であって受注ではなく、品不足のときに出された注文は供給過剰になれば取り消されることもあります。今後の四半期で見るべきは、その関心が実際の受注に変わるかどうかです。",
        ko: "ASML은 칩을 만드는 장비를 만드는 회사로, 이 페이지의 누구보다 상류에 있습니다. 계획의 변화가 가장 먼저 드러나는 곳이 이 회사의 수주입니다. 4년 뒤 주문에 대한 관심은 반도체 업체들이 이 건설이 계속될 것으로 본다는 뜻입니다. 다만 아직은 관심일 뿐 주문이 아니며, 품귀 때 낸 주문은 공급 과잉이 오면 취소될 수도 있습니다. 앞으로의 분기에서 지켜볼 것은 그 관심이 실제 수주로 바뀌는지입니다."
      }
    },
    {
      d: "2026-10-13",
      who: { en: "Elon Musk", ja: "イーロン・マスク", ko: "일론 머스크" },
      role: { en: "CEO, SpaceX and Tesla", ja: "SpaceX・Tesla CEO", ko: "SpaceX·테슬라 CEO" },
      where: { en: "Post on X", ja: "X への投稿", ko: "X 게시물" },
      url: "https://www.benzinga.com/markets/tech/26/10/62347725/elon-musk-has-a-warning-for-ai-data-center-investors-says-funding-is-only-half-the-battle-spacex-has-a-super-cracked-team-even-we-find-it-very-difficult",
      t: {
        en: "Getting money to build complex hardware systems with massive power, cooling & networking is not the same as doing it.",
        ja: "巨大な電力・冷却・ネットワークを伴う複雑なハードウェアシステムを作るための資金を得ることは、それを実際にやり遂げることとは違う。",
        ko: "막대한 전력·냉각·네트워킹이 필요한 복잡한 하드웨어 시스템을 짓기 위해 돈을 마련하는 것은, 그것을 실제로 해내는 것과 같지 않다."
      },
      why: {
        en: "A builder's warning to the people funding the build. Money raised for a data centre is a promise; the electricity, cooling and equipment that make it earn are a separate test, passed or failed years later. For someone holding for decades, the useful habit is to judge this build-out by what is switched on and earning, not by what has been announced or financed.",
        ja: "建設する側から、資金を出す側への警告です。データセンターのために集めた資金は約束にすぎず、それを稼ぐ設備にする電力・冷却・機器は別の試験で、その合否が出るのは何年も後です。数十年単位で保有する人にとって役に立つのは、この建設を「発表された額」や「調達された額」ではなく、「実際に稼働して稼いでいるもの」で判断する習慣です。",
        ko: "짓는 쪽이 돈을 대는 쪽에 보내는 경고입니다. 데이터센터를 위해 모은 돈은 약속일 뿐이고, 그것을 돈 버는 설비로 만드는 전력·냉각·장비는 별개의 시험이며 그 결과는 몇 년 뒤에야 나옵니다. 수십 년을 보유하는 사람에게 유용한 습관은 이 건설을 '발표된 금액'이나 '조달된 금액'이 아니라 '실제로 가동되어 돈을 벌고 있는 것'으로 판단하는 것입니다."
      }
    },
    {
      d: "2026-10-06",
      who: { en: "Lisa Su", ja: "リサ・スー", ko: "리사 수" },
      role: { en: "CEO, AMD", ja: "AMD CEO", ko: "AMD CEO" },
      where: { en: "Speaking to reporters in Taipei", ja: "台北での記者団への発言", ko: "타이베이 기자단 발언" },
      url: "https://www.benzinga.com/markets/prediction-markets/26/10/62190764/amd-ai-demand-lisa-su-supply",
      t: {
        en: "We're going to substantially increase our supply in 2027, but we can definitely use more.",
        ja: "2027年には供給を大幅に増やすが、それでも、もっとあっても確実に使い切れる。",
        ko: "2027년에는 공급을 대폭 늘리겠지만, 그보다 더 있어도 분명히 다 쓸 수 있다."
      },
      why: {
        en: "Two months after saying demand was running above expectations (below), the constraint she names is supply, and the fix she names has a year on it. When the limit is how fast factories, memory and packaging can be built, the businesses that build them hold the scarce thing for now. Scarcity of that kind is also what invites the capacity that ends it, which is the other half of the next entry.",
        ja: "需要が想定を上回っていると語った2か月後(下)、彼女が挙げた制約は供給で、その解決策には「2027年」という年が付いています。上限が工場・メモリ・パッケージングを建てる速さで決まるなら、今のところ希少なものを握っているのはそれを建てる側です。ただし、そうした希少性こそが、それを終わらせる設備投資を呼び込みます。それが次の項目のもう半分です。",
        ko: "수요가 예상을 웃돈다고 말한 지 두 달 뒤(아래), 그가 든 제약은 공급이고 해법에는 '2027년'이라는 연도가 붙어 있습니다. 한계가 공장·메모리·패키징을 짓는 속도로 정해진다면, 지금 희소한 것을 쥐고 있는 쪽은 그것을 짓는 기업입니다. 다만 그런 희소성이야말로 그것을 끝낼 설비 투자를 불러들입니다. 그것이 다음 항목의 나머지 절반입니다."
      }
    },
    {
      d: "2026-09-23",
      who: { en: "Jensen Huang", ja: "ジェンスン・ファン", ko: "젠슨 황" },
      role: { en: "CEO, Nvidia", ja: "Nvidia CEO", ko: "엔비디아 CEO" },
      where: { en: "The Ezra Klein Show (podcast)", ja: "ポッドキャスト「The Ezra Klein Show」", ko: "팟캐스트 'The Ezra Klein Show'" },
      url: "https://finance.yahoo.com/technology/ai/articles/jensen-huang-says-ai-boom-132740720.html",
      t: {
        en: "At some point demand and supply will be inverted again. That's just the nature of markets.",
        ja: "いずれ需要と供給はまた逆転する。それが市場というものだ。",
        ko: "언젠가 수요와 공급은 다시 뒤집힌다. 그게 시장의 본성이다."
      },
      why: {
        en: "The rarest kind of statement on this page: the person with the most to lose from a downturn saying one will come. He put it two or three years out, and that timing is the part to check later. For someone holding for decades the date matters less than the shape. A shortage that turns into a glut is the ordinary cycle of every capital-intensive industry, and prices paid at the peak of the shortage are the ones that take longest to earn back.",
        ja: "このページで最も珍しい種類の発言です。下降局面で最も失うものが大きい人物が、それは来ると言っている。彼はそれを2〜3年先としており、後で確かめるべきはその時期です。数十年保有する人にとっては、時期よりも形のほうが重要です。品不足が供給過剰に変わるのは、あらゆる資本集約型産業のごく普通の循環であり、品不足のピークで払った価格ほど、取り戻すのに時間がかかります。",
        ko: "이 페이지에서 가장 드문 종류의 발언입니다. 하강 국면에서 잃을 것이 가장 많은 인물이 그것이 온다고 말하고 있습니다. 그는 그 시점을 2~3년 뒤로 잡았고, 나중에 확인할 것은 바로 그 시점입니다. 수십 년을 보유하는 사람에게는 시점보다 모양이 더 중요합니다. 품귀가 공급 과잉으로 바뀌는 것은 모든 자본집약 산업의 평범한 순환이며, 품귀의 정점에서 치른 가격일수록 되찾는 데 오래 걸립니다."
      }
    },
    {
      d: "2026-09-06",
      who: { en: "Jensen Huang", ja: "ジェンスン・ファン", ko: "젠슨 황" },
      role: { en: "CEO, Nvidia", ja: "Nvidia CEO", ko: "엔비디아 CEO" },
      where: { en: "Post on X", ja: "X への投稿", ko: "X 게시물" },
      url: "https://finance.yahoo.com/technology/ai/articles/jensen-huang-declares-agi-arrived-163016628.html",
      t: {
        en: "AGI has arrived.",
        ja: "AGIは到達した。",
        ko: "AGI는 도달했다."
      },
      why: {
        en: "Read it beside what the same person said on the earnings call eleven days earlier, below. A chief executive marketing his own hardware and a chief executive answering analysts are two different registers, and the gap between them is the most useful thing on this page.",
        ja: "11日前の決算説明会での同じ人物の発言(下)と並べて読んでください。自社ハードを売る立場での発言と、アナリストに答える立場での発言は別の言語です。そしてその落差こそが、このページで最も役に立つ情報です。",
        ko: "11일 전 실적 발표에서 같은 인물이 한 발언(아래)과 나란히 놓고 읽으십시오. 자사 하드웨어를 파는 자리에서의 발언과 애널리스트에게 답하는 자리에서의 발언은 다른 언어입니다. 그리고 그 격차가 이 페이지에서 가장 쓸모 있는 정보입니다."
      }
    },
    {
      d: "2026-08-26",
      who: { en: "Jensen Huang", ja: "ジェンスン・ファン", ko: "젠슨 황" },
      role: { en: "CEO, Nvidia", ja: "Nvidia CEO", ko: "엔비디아 CEO" },
      where: { en: "Q2 FY2027 earnings call", ja: "2027年度第2四半期 決算説明会", ko: "FY2027 2분기 실적 발표" },
      url: "https://explainx.ai/blog/jensen-huang-agi-has-arrived-gpt-6-astra-nvidia-september-2026",
      t: {
        en: "If we had more compute, we could generate more profitable tokens.",
        ja: "もっと計算資源があれば、もっと利益の出るトークンを生成できる。",
        ko: "연산 자원이 더 있다면, 더 수익성 있는 토큰을 생성할 수 있다."
      },
      why: {
        en: "This is the infrastructure argument stated by the person with the most to gain from it, which is a reason to check it rather than dismiss it. If compute is the binding constraint, the constraint behind compute is electricity — and that is a physical build-out with permitting queues and grid connections, not a software release cycle.",
        ja: "これは、その主張から最も利益を得る人物の口から出た「インフラ論」です。だからこそ退けるのではなく検証する価値があります。計算資源が制約なら、その計算資源の背後にある制約は電力です。そして電力は、ソフトウェアのリリースサイクルではなく、許認可待ちと系統接続を伴う物理的な建設です。",
        ko: "이것은 그 주장으로 가장 크게 이득을 보는 인물의 입에서 나온 '인프라 논리'입니다. 그래서 무시할 것이 아니라 검증할 가치가 있습니다. 연산이 제약이라면 그 연산 뒤의 제약은 전력이고, 전력은 소프트웨어 릴리스 주기가 아니라 인허가 대기와 계통 연결을 수반하는 물리적 건설입니다."
      }
    },
    {
      d: "2026-08-04",
      who: { en: "Lisa Su", ja: "リサ・スー", ko: "리사 수" },
      role: { en: "CEO, AMD", ja: "AMD CEO", ko: "AMD CEO" },
      where: { en: "Q2 2026 earnings call", ja: "2026年第2四半期 決算説明会", ko: "2026년 2분기 실적 발표" },
      url: "https://www.cnbc.com/2026/08/04/amd-earnings-report-q2-2026.html",
      t: {
        en: "Demand for both accelerators and CPUs is growing well above our prior expectations.",
        ja: "アクセラレータとCPUの双方で、需要は当社の従来想定を大きく上回って伸びている。",
        ko: "가속기와 CPU 양쪽 모두에서 수요가 기존 예상을 크게 웃돌며 성장하고 있다."
      },
      why: {
        en: "Note what it does not say. Demand running above expectations is a statement about revenue, not about the return on a share bought at today's price. AMD's revenue rose 50% and its data-centre sales doubled in the same quarter — and the stock fell on the day. That gap is the entire subject of this site.",
        ja: "言っていないことに注目してください。需要が想定を上回るのは売上の話であって、今日の株価で買った株のリターンの話ではありません。同じ四半期にAMDの売上は50%増、データセンター部門は倍増しました — そしてその日、株価は下落しました。この落差こそがこのサイトの主題そのものです。",
        ko: "말하지 않은 것에 주목하십시오. 수요가 예상을 웃도는 것은 매출의 이야기이지, 오늘의 주가에 산 주식의 수익률 이야기가 아닙니다. 같은 분기에 AMD의 매출은 50% 늘었고 데이터센터 매출은 두 배가 되었습니다 — 그리고 그날 주가는 떨어졌습니다. 이 간극이 이 사이트의 주제 그 자체입니다."
      }
    },
    {
      d: "2026-07-14",
      who: { en: "Mark Zuckerberg", ja: "マーク・ザッカーバーグ", ko: "마크 저커버그" },
      role: { en: "CEO, Meta", ja: "Meta CEO", ko: "메타 CEO" },
      where: { en: "On Meta's multi-gigawatt AI clusters", ja: "Metaのギガワット級AIクラスタについて", ko: "메타의 기가와트급 AI 클러스터에 대해" },
      url: "https://www.itpro.com/infrastructure/data-centres/meta-working-on-a-5gw-data-center-to-supercharge-ai-infrastructure-and-mark-zuckerberg-says-one-cluster-alone-covers-a-significant-part-of-the-footprint-of-manhattan",
      t: {
        en: "Just one of these covers a significant part of the footprint of Manhattan.",
        ja: "このうちのたった1つが、マンハッタンの面積のかなりの部分を覆う。",
        ko: "이 가운데 단 하나가 맨해튼 면적의 상당 부분을 덮는다."
      },
      why: {
        en: "The clearest statement that this build-out is physical. Land, transformers, turbines, water and transmission lines have lead times measured in years and cannot be accelerated by capital alone. That is what makes the suppliers of those things a different kind of exposure from the model companies — and also what makes them capital-intensive businesses with all the risks that carries.",
        ja: "この建設が物理的なものであることを最も明確に示した発言です。土地、変圧器、タービン、水、送電線のリードタイムは年単位で、資金だけでは短縮できません。だからこそ、それらを供給する側はモデル企業とは性質の違うエクスポージャーになります — そして同時に、資本集約型事業に固有のリスクを全部背負う商売でもあります。",
        ko: "이 건설이 물리적인 것임을 가장 분명하게 보여 준 발언입니다. 토지, 변압기, 터빈, 물, 송전선의 리드타임은 연 단위이고 자본만으로 단축되지 않습니다. 그래서 이것들을 공급하는 쪽은 모델 기업과는 성격이 다른 익스포저가 됩니다 — 동시에 자본집약적 사업 특유의 위험을 그대로 지는 장사이기도 합니다."
      }
    }
  ];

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

  function render(root) {
    var lang = document.documentElement.lang || "en";
    if (!LABEL[lang]) lang = "en";
    var L = LABEL[lang];
    root.textContent = "";

    var stamp = el("p", "voices-updated", L.updated + ": " + fmtDate(UPDATED, lang));
    root.appendChild(stamp);

    if (!VOICES.length) {
      root.appendChild(el("p", "small", L.empty));
      return;
    }

    var list = el("div", "voices-list");
    VOICES.forEach(function (v) {
      var card = el("article", "voice");

      var head = el("div", "voice-head");
      head.appendChild(el("span", "voice-who", v.who[lang]));
      head.appendChild(el("span", "voice-role", v.role[lang]));
      head.appendChild(el("span", "voice-date", fmtDate(v.d, lang)));
      card.appendChild(head);

      var fig = el("figure");
      var bq = el("blockquote");
      bq.appendChild(el("p", "voice-text", "“" + v.t[lang] + "”"));
      if (lang !== "en") bq.appendChild(el("p", "voice-orig", "“" + v.t.en + "”"));
      fig.appendChild(bq);

      var cap = el("figcaption", "voice-src");
      cap.appendChild(document.createTextNode(v.where[lang] + " · "));
      var a = el("a", null, L.source);
      a.href = v.url;
      a.target = "_blank";
      a.rel = "noopener nofollow";
      cap.appendChild(a);
      fig.appendChild(cap);
      card.appendChild(fig);

      var why = el("div", "voice-why");
      why.appendChild(el("strong", null, L.why));
      why.appendChild(document.createTextNode(" " + v.why[lang]));
      card.appendChild(why);

      list.appendChild(card);
    });
    root.appendChild(list);
  }

  function init() {
    var root = document.getElementById("voices-root");
    if (root) render(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
