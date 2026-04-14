export const metadata = {
  title: "個人情報の取り扱い",
};

export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "32px 20px 60px", lineHeight: 1.8 }}>
      <h1>個人情報の取り扱い</h1>
      <p>
        本キャンペーンでご入力いただいたお客様情報（氏名、電話番号、メールアドレス、住所、申込内容）は、
        お申し込み受付・ご連絡・宅配可否確認の目的でのみ利用します。
      </p>
      <p>
        法令に基づく場合を除き、お客様の同意なく第三者へ提供することはありません。不要となった情報は、
        適切な方法で管理・削除いたします。
      </p>
      <p>
        本キャンペーンに関するお問い合わせは、運営担当までご連絡ください。
      </p>
    </main>
  );
}
