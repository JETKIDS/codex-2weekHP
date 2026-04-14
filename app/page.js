"use client";

import { useMemo, useState } from "react";

const createInitialForm = () => ({
  name: "",
  phone: "",
  email: "",
  postalCode: "",
  address: "",
  note: "",
  consent: false,
  website: "",
  productSelections: [],
});

const productCatalog = [
  {
    name: "カルパワー",
    image: "/products/カルパワー.png",
    category: "機能性",
    detail: "栄養機能食品（鉄・葉酸）。1本で1日分のカルシウム/鉄分を補給し、骨の健康維持をサポート。",
  },
  {
    name: "カルパワーYG",
    image: "/products/カルパワーYG.png",
    category: "機能性",
    detail: "カルシウム・鉄分などを手軽に補える、骨の健康を意識したヨーグルトタイプ。",
  },
  {
    name: "ガセリYG",
    image: "/products/ガセリYG.png",
    category: "機能性",
    detail: "機能性表示食品。肥満気味の方の内臓脂肪を減らし、腸内環境を改善する機能が報告されています。",
  },
  {
    name: "ガセリドリンク",
    image: "/products/ガセリドリンク.png",
    category: "機能性",
    detail: "機能性表示食品。ガセリ菌SP株配合、脂肪ゼロ・砂糖不使用で続けやすいドリンクタイプ。",
  },
  {
    name: "グルコサミンせんいプラス",
    image: "/products/グルコサミンせんいプラス.png",
    category: "機能性",
    detail: "機能性表示食品。ヒアルロン酸のもとになるN-アセチルグルコサミン1,000mgと食物繊維を配合。",
  },
  {
    name: "グルコサミンパワー",
    image: "/products/グルコサミンパワー.png",
    category: "機能性",
    detail: "機能性表示食品。N-アセチルグルコサミン1,000mg配合、ひざ・関節が気になる方の毎日に。",
  },
  {
    name: "ルテイン＆GABA",
    image: "/products/ルテイン＆GABA.png",
    category: "機能性",
    detail: "機能性表示食品。目の調子を整え、事務的作業による一時的ストレス/疲労感を緩和し、血圧が高めの方に適した機能が報告されています。",
  },
  {
    name: "ナイトチア",
    image: "/products/ナイトチア.png",
    category: "機能性",
    detail: "機能性表示食品。睡眠の質（眠りの深さ）や目のピント調節をサポートし、肌の乾燥から守る機能が報告されています。",
  },
  {
    name: "βラクトリン",
    image: "/products/βラクトリン.png",
    category: "機能性",
    detail: "機能性表示食品。加齢に伴って低下する記憶力（思い出す力）の維持が報告されています。",
  },
  {
    name: "直行便YG",
    image: "/products/直行便YG.png",
    category: "機能性",
    detail: "3層カプセルでビフィズス菌SP株を生きて腸まで届ける設計。おなかの環境を意識する方に。",
  },
  {
    name: "おいしい牛乳100ml",
    image: "/products/おいしい牛乳100ml.png",
    category: "定番",
    detail: "生乳100%使用。毎日の食卓に寄り添う宅配用おいしい牛乳。",
  },
  {
    name: "おいしい牛乳180ml",
    image: "/products/おいしい牛乳180ml.png",
    category: "定番",
    detail: "低温脱気製法で生乳本来のおいしさを引き出した牛乳。",
  },
  {
    name: "いちごミルク",
    image: "/products/いちごミルク.png",
    category: "定番",
    detail: "朝食からお風呂あがりまで楽しめる、さわやかないちご風味。",
  },
  {
    name: "フルーツ",
    image: "/products/フルーツ.png",
    category: "定番",
    detail: "さっぱりフルーツ味とまろやかなミルク風味の乳飲料。",
  },
  {
    name: "コーヒー",
    image: "/products/コーヒー.png",
    category: "定番",
    detail: "香ばしいコーヒー感とまろやかなミルク風味の定番。",
  },
  {
    name: "大豆",
    image: "/products/大豆.png",
    category: "定番",
    detail: "大豆たんぱく質・大豆イソフラボンを含むノンコレステロール飲料。",
  },
  {
    name: "壮快黒酢",
    image: "/products/壮快黒酢.png",
    category: "定番",
    detail: "国産純玄米黒酢8ml使用。りんご果汁とはちみつ入りの黒酢飲料。",
  },
];

const faqItems = [
  {
    q: "本当に2週間無料ですか？",
    a: "はい。対象商品を2週間無料でお試しいただけます。詳細条件は担当よりご案内します。",
  },
  {
    q: "複数の商品を申し込めますか？",
    a: "はい。複数商品にチェックできます。週あたり合計14本まで選択可能です。",
  },
  {
    q: "申し込み後はどうなりますか？",
    a: "受付後に担当からお電話またはメールでご連絡し、宅配開始日などを確認します。",
  },
];

function getSelection(form, name) {
  return form.productSelections.find((item) => item.name === name);
}

export default function HomePage() {
  const [form, setForm] = useState(createInitialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const totalWeeklyBottles = useMemo(
    () => form.productSelections.reduce((sum, item) => sum + item.quantity, 0),
    [form.productSelections]
  );

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleProduct = (name, checked) => {
    setForm((prev) => {
      const current = getSelection(prev, name);
      if (checked && !current) {
        if (prev.productSelections.reduce((sum, item) => sum + item.quantity, 0) >= 14) {
          return prev;
        }
        return {
          ...prev,
          productSelections: [...prev.productSelections, { name, quantity: 1 }],
        };
      }

      if (!checked && current) {
        return {
          ...prev,
          productSelections: prev.productSelections.filter((item) => item.name !== name),
        };
      }

      return prev;
    });
  };

  const updateQuantity = (name, delta) => {
    setForm((prev) => {
      const current = getSelection(prev, name);
      if (!current) {
        return prev;
      }

      const otherTotal = prev.productSelections
        .filter((item) => item.name !== name)
        .reduce((sum, item) => sum + item.quantity, 0);

      const nextQuantity = Math.max(1, Math.min(14, current.quantity + delta));
      if (otherTotal + nextQuantity > 14) {
        return prev;
      }

      return {
        ...prev,
        productSelections: prev.productSelections.map((item) =>
          item.name === name ? { ...item, quantity: nextQuantity } : item
        ),
      };
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (form.productSelections.length === 0) {
      setMessage("希望商品を1つ以上選択してください。");
      setLoading(false);
      return;
    }

    if (totalWeeklyBottles > 14) {
      setMessage("週あたり本数の合計は14本までです。");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, totalWeeklyBottles }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "送信に失敗しました。");
      }

      setMessage("お申し込みありがとうございます。内容を受け付けました。");
      setForm(createInitialForm());
    } catch (err) {
      setMessage(err.message || "エラーが発生しました。時間を置いて再度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      <section className="hero">
        <div className="heroCopy">
          <p className="badge">雪印メグミルク 宅配サービス</p>
          <h1>
            スローライフキャンペーン
            <span>2週間無料でおためし</span>
          </h1>
          <p className="lead">毎日の暮らしに合わせて、気になる商品を気軽に体験。スマホから約1分でお申し込みできます。</p>
          <div className="heroCtaRow">
            <a className="ctaPrimary" href="#apply">今すぐ申し込む</a>
            <a className="ctaGhost" href="#products">商品を見る</a>
          </div>
          <ul className="heroPoints">
            <li>メール必須で受付完了後すぐ自動返信</li>
            <li>希望商品ごとに本数を指定可能</li>
            <li>週あたり本数は合計14本まで</li>
          </ul>
        </div>
        <div className="heroVisual">
          <img src="/2week-hero.jpg" alt="スローライフキャンペーン メインビジュアル" />
        </div>
      </section>

      <section className="voicesSection">
        <div className="sectionHead">
          <h2>お客様の声</h2>
          <p>チラシ「お客様の声」面をもとに、読みやすくピックアップして掲載しています。</p>
        </div>
        <div className="voicesGrid">
          <article className="voiceCard voiceCut1">
            <img src="/2week-voice2(1).png" alt="お客様の声 1" />
            <div className="voiceOverlay">「毎日の習慣にしやすい」</div>
          </article>
          <article className="voiceCard voiceCut2">
            <img src="/2week-voice2(2).png" alt="お客様の声 2" />
            <div className="voiceOverlay">「続けるきっかけになった」</div>
          </article>
          <article className="voiceCard voiceCut3">
            <img src="/2week-voice2(3).png" alt="お客様の声 3" />
            <div className="voiceOverlay">「家族にも好評でした」</div>
          </article>
        </div>
      </section>

      <section className="steps">
        <h2>お申し込みの流れ</h2>
        <div className="stepGrid">
          <article>
            <p>STEP 1</p>
            <h3>商品にチェック</h3>
            <span>希望商品ごとに本数を指定</span>
          </article>
          <article>
            <p>STEP 2</p>
            <h3>フォーム送信</h3>
            <span>1分ほどで申し込み完了</span>
          </article>
          <article>
            <p>STEP 3</p>
            <h3>担当からご連絡</h3>
            <span>開始時期や詳細を確認してスタート</span>
          </article>
        </div>
      </section>

      <section className="products" id="products">
        <div className="sectionHead">
          <h2>対象商品一覧</h2>
          <p>機能性商品を上段に配置しています。</p>
          <p>※機能性に関する表示は、各商品の届出表示・商品情報に基づき記載しています。</p>
        </div>
        <div className="productGrid">
          {productCatalog.map((item) => (
            <article key={item.name} className="productCard staticCard">
              <img src={item.image} alt={item.name} />
              <span>{item.name}</span>
              <small>{item.category}</small>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
        <p className="officialLinkNote">
          詳細な商品情報をご覧になりたい方は、以下の雪印メグミルク公式ページからご覧ください。{" "}
          <a href="https://www.meg-snow.com/takuhai/commodity/" target="_blank" rel="noreferrer">
            雪印メグミルク 宅配商品一覧（公式）
          </a>
        </p>
      </section>

      <section className="formSection" id="apply">
        <h2>無料お試し お申し込みフォーム</h2>
        <p className="formCaption">
          希望商品にチェックを入れ、<strong>1週間のお届け希望本数</strong>を商品ごとに +/- で調整してください。（<strong>週あたり合計14本まで</strong>）
        </p>
        <div className="noticeBox" role="note" aria-label="注意事項">
          <p className="noticeTitle">注意事項</p>
          <p className="deliveryNote">配達エリア外の場合は、お届けできない場合がございます。</p>
        </div>

        <div className="selectionSummary">
          <strong>現在の合計本数: {totalWeeklyBottles} / 14本</strong>
        </div>

        <div className="selectionGrid">
          {productCatalog.map((item) => {
            const selected = getSelection(form, item.name);
            const quantity = selected?.quantity ?? 0;
            const canIncrease =
              selected && totalWeeklyBottles - quantity + (quantity + 1) <= 14;

            return (
              <label key={item.name} className={`selectionItem ${selected ? "active" : ""}`}>
                <div className="selectionTop">
                  <input
                    type="checkbox"
                    checked={Boolean(selected)}
                    onChange={(e) => toggleProduct(item.name, e.target.checked)}
                  />
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p>{item.name}</p>
                  </div>
                </div>

                <div className="qtyStepper">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.name, -1)}
                    disabled={!selected || quantity <= 1}
                    aria-label={`${item.name} 本数を減らす`}
                  >
                    -
                  </button>
                  <span>{selected ? quantity : 0}本/週</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.name, 1)}
                    disabled={!selected || !canIncrease}
                    aria-label={`${item.name} 本数を増やす`}
                  >
                    +
                  </button>
                </div>
              </label>
            );
          })}
        </div>

        <form onSubmit={onSubmit} className="form">
          <label>
            お名前
            <input name="name" value={form.name ?? ""} onChange={onChange} required />
          </label>

          <label>
            お電話番号
            <input name="phone" value={form.phone ?? ""} onChange={onChange} required />
          </label>

          <label>
            メールアドレス
            <input type="email" name="email" value={form.email ?? ""} onChange={onChange} required />
          </label>

          <label>
            郵便番号
            <input name="postalCode" value={form.postalCode ?? ""} onChange={onChange} required />
          </label>

          <label>
            ご住所
            <input name="address" value={form.address ?? ""} onChange={onChange} required />
          </label>

          <label>
            ご要望・備考（任意）
            <textarea name="note" value={form.note ?? ""} onChange={onChange} rows={4} />
          </label>

          <input
            type="text"
            name="website"
            value={form.website ?? ""}
            onChange={onChange}
            className="honeypot"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <label className="consentRow">
            <input
              type="checkbox"
              name="consent"
              checked={Boolean(form.consent)}
              onChange={(e) => setForm((prev) => ({ ...prev, consent: e.target.checked }))}
              required
            />
            <span>
              <a href="/privacy" target="_blank" rel="noreferrer">個人情報の取り扱い</a>に同意する
            </span>
          </label>

          <button type="submit" disabled={loading}>{loading ? "送信中..." : "申し込む"}</button>
        </form>
        {message && <p className="message">{message}</p>}
        <div className="trustBox">
          <p>ご入力いただいたお客様情報は、本キャンペーン受付およびご連絡の目的以外では使用いたしません。</p>
          <p>お申し込み後に、しつこい営業や強引な勧誘を行うことはありませんのでご安心ください。</p>
        </div>
      </section>

      <section className="faq">
        <h2>よくあるご質問</h2>
        <div className="faqList">
          {faqItems.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <a className="floatingCta" href="#apply">無料お試しを申し込む</a>
    </main>
  );
}
