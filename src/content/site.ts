import type { ServiceType } from "@prisma/client";

// ---------------------------------------------------------------------------
// Single source of truth for every text string and photo on the landing page.
// To rebrand the site: change colors in src/app/globals.css (the --brand,
// --navy, --accent, --highlight tokens), change text/prices below, and drop
// photo files into /public/images at the paths referenced here (placeholders
// render automatically until a real file exists at that exact path).
// ---------------------------------------------------------------------------

export const company = {
  name: "エアコン修理センター",
  phone: "0120-823-043",
  phoneNote: "24時間365日 電話相談受付中",
};

export const hero = {
  badge: "地域最安に挑戦中!",
  headlineTop: "エアコントラブル",
  headlineBottom: "最短10分で駆けつけます!",
  subCopy: "全国対応・お見積り完全無料。追加料金の心配なく、安心してご依頼いただけます。",
  freeBadge: { value: "0円", label: "出張・お見積り" },
  stats: [
    { value: "90%", label: "問題解決率" },
    { value: "10分", label: "最短到着" },
    { value: "24/365", label: "電話受付" },
  ],
  photo: { src: "/images/hero-technician.jpg", label: "作業員の写真" },
};

export const campaign = {
  title: "基本料金",
  basePrice: "5,500円",
  campaignLabel: "今月限定キャンペーン価格",
  campaignPrice: "1,980円〜",
};

export const problems: { service: ServiceType; photo: { src: string; label: string } }[] = [
  { service: "REPAIR", photo: { src: "/images/problem-repair.jpg", label: "冷たい風が出ない" } },
  { service: "GAS_REFILL", photo: { src: "/images/problem-gas.jpg", label: "風が効かない" } },
  { service: "CLEANING", photo: { src: "/images/problem-cleaning.jpg", label: "エアコンが臭う" } },
  { service: "MAINTENANCE", photo: { src: "/images/problem-maintenance.jpg", label: "異音・異臭がする" } },
];

export const pricingPlans: { service: ServiceType; price: string }[] = [
  { service: "REPAIR", price: "8,800円〜" },
  { service: "GAS_REFILL", price: "8,800円〜17,600円" },
  { service: "CLEANING", price: "10,450円〜" },
  { service: "MAINTENANCE", price: "6,600円〜" },
];

export const areaBanner = {
  title: "地域最安値に挑戦中",
  desc: "他社のお見積りより高い場合はご相談ください。できる限りご希望に近い価格でご案内します。",
};

export const whyChosenUs = [
  {
    number: "01",
    title: "業界最大級の対応実績",
    desc: "累計15万件を超える対応実績。あらゆるメーカー・機種のトラブルに対応します。",
    photo: { src: "/images/why-1.jpg", label: "対応実績の写真" },
  },
  {
    number: "02",
    title: "地域密着の即日対応",
    desc: "お近くの技術者が最短即日で駆けつけます。急なトラブルも安心です。",
    photo: { src: "/images/why-2.jpg", label: "即日対応の写真" },
  },
  {
    number: "03",
    title: "累計10,000件以上の実績",
    desc: "豊富な経験を持つ技術者が、原因の特定から修理まで丁寧に対応します。",
    photo: { src: "/images/why-3.jpg", label: "技術者の写真" },
  },
  {
    number: "04",
    title: "充実したアフターサポート",
    desc: "作業後も安心の保証付き。万が一の再発時も無料で対応いたします。",
    photo: { src: "/images/why-4.jpg", label: "アフターサポートの写真" },
  },
];

export const brandLogos = [
  { name: "HITACHI", src: "/images/logos/hitachi.png" },
  { name: "FUJITSU", src: "/images/logos/fujitsu.png" },
  { name: "SHARP", src: "/images/logos/sharp.png" },
  { name: "Mitsubishi", src: "/images/logos/mitsubishi.png" },
  { name: "CORONA", src: "/images/logos/corona.png" },
  { name: "Panasonic", src: "/images/logos/panasonic.png" },
  { name: "TOSHIBA", src: "/images/logos/toshiba.png" },
  { name: "DAIKIN", src: "/images/logos/daikin.png" },
];

export const comparisonTable = {
  columns: ["", "他社", "当社"],
  rows: [
    { label: "出張・お見積り", other: "有料の場合あり", us: "完全無料" },
    { label: "到着スピード", other: "数日〜1週間", us: "最短即日" },
    { label: "追加料金", other: "作業後に発生することも", us: "一切なし" },
    { label: "保証", other: "なし・短期間", us: "最大1年間" },
  ],
};

export const processSteps = [
  { step: "1", title: "お問い合わせ", desc: "24時間受付・電話またはWebフォームで簡単1分" },
  { step: "2", title: "最短即日訪問", desc: "お近くの技術者が最短当日に駆けつけます" },
  { step: "3", title: "無料お見積り", desc: "作業前に内容と金額を説明。納得後に作業開始" },
];

export const testimonials = [
  {
    name: "S.K様",
    area: "福岡県",
    rating: 5,
    comment:
      "急にエアコンが効かなくなってしまい、とても不安でした。電話してすぐに対応してくれて、翌日には修理が完了しました。丁寧な対応で大変満足です。",
    photo: { src: "/images/testimonial-1.jpg", label: "お客様の写真" },
  },
  {
    name: "M.T様",
    area: "熊本県",
    rating: 5,
    comment:
      "電話してすぐに対応してくれました。原因からきちんと説明してもらい、料金も事前に分かったので安心してお願いできました。",
    photo: { src: "/images/testimonial-2.jpg", label: "お客様の写真" },
  },
  {
    name: "Y.H様",
    area: "東京都",
    rating: 5,
    comment:
      "小さい子供がいる家庭でエアコンが使えず困っていましたが、その日のうちに対応していただきました。丁寧な対応で本当に助かりました。",
    photo: { src: "/images/testimonial-3.jpg", label: "お客様の写真" },
  },
];

export const caseStudies = [
  {
    caseNo: "01",
    tag: "水漏れ",
    title: "エアコン本体から水漏れ",
    desc: "ドレンホースに砂・ゴミが詰まり排水できなくなっていたため、専用器具で清掃し水漏れを解消しました。",
    photo: { src: "/images/case-1.jpg", label: "施工実績の写真" },
  },
  {
    caseNo: "02",
    tag: "異物混入",
    title: "室外機に異物混入",
    desc: "お客様自身でお掃除をした際に部品内部にゴミが入り込み動かなくなっていたため、部品を新品に交換しました。",
    photo: { src: "/images/case-2.jpg", label: "施工実績の写真" },
  },
  {
    caseNo: "03",
    tag: "冷媒ガス不足",
    title: "風が冷えない",
    desc: "室外機と配管の繋ぎ目からガス漏れが発生していたため、ガスチャージ・修理を行い正常に稼働するようになりました。",
    photo: { src: "/images/case-3.jpg", label: "施工実績の写真" },
  },
];

export const faqs = [
  { q: "見積り後にキャンセルできますか？", a: "はい、無料お見積り後のキャンセルは一切費用がかかりません。" },
  { q: "追加料金が発生することはありますか？", a: "作業前に必ず総額をご説明し、同意をいただいてから作業します。事後の追加請求はありません。" },
  { q: "支払い方法は？", a: "現金・クレジットカード・銀行振込に対応しています。" },
  { q: "保証はありますか？", a: "修理内容によって最大1年間の無料保証が付きます。" },
  { q: "深夜や早朝でも対応可能ですか？", a: "事前にご連絡いただければ夜間・早朝の対応も可能です。別途料金が発生する場合がございます。" },
];
