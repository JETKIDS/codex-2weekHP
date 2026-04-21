import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

export const runtime = "nodejs";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const requestStore = new Map();
const ADMIN_NOTIFY_EMAIL = "niconicomilk.kameyama@gmail.com";

const schema = z.object({
  name: z.string().min(1, "お名前を入力してください。"),
  phone: z.string().min(8, "電話番号を確認してください。"),
  email: z.email("メールアドレス形式が正しくありません。"),
  productSelections: z
    .array(
      z.object({
        name: z.string().min(1, "商品名が不正です。"),
        quantity: z
          .preprocess(
            (value) => Number(value),
            z.number().int().min(1, "本数は1本以上で入力してください。").max(14, "本数は14本以下で入力してください。")
          ),
      })
    )
    .min(1, "希望商品を1つ以上選択してください。"),
  postalCode: z.string().min(3, "郵便番号を入力してください。"),
  address: z.string().min(5, "住所を入力してください。"),
  note: z.string().optional().default(""),
  consent: z.literal(true, {
    errorMap: () => ({ message: "個人情報の取り扱いへの同意が必要です。" }),
  }),
  website: z.string().optional().default(""),
});

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = requestStore.get(ip);

  if (!entry || now - entry.windowStart >= WINDOW_MS) {
    requestStore.set(ip, { count: 1, windowStart: now });
    return true;
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  entry.count += 1;
  requestStore.set(ip, entry);
  return true;
}

function buildTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    throw new Error("Gmail設定が不足しています。GMAIL_USER / GMAIL_APP_PASSWORD を設定してください。");
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "送信回数が上限に達しました。時間をおいて再度お試しください。" },
        { status: 429 }
      );
    }

    const json = await request.json();
    const parsed = schema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "入力内容が不正です。" },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.website) {
      return NextResponse.json({ ok: true });
    }

    const totalWeeklyBottles = data.productSelections.reduce((sum, item) => sum + item.quantity, 0);
    if (totalWeeklyBottles > 14) {
      return NextResponse.json({ error: "週あたり本数の合計は14本までです。" }, { status: 400 });
    }

    const selectedProductsText = data.productSelections
      .map((item) => `- ${item.name}: ${item.quantity}本`)
      .join("\n");

    const transporter = buildTransporter();
    const notifyRecipients = [ADMIN_NOTIFY_EMAIL];

    const notifyResult = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: notifyRecipients,
      subject: "【スローライフキャンペーン】新規申し込み",
      text: `
新しい申し込みがありました。

お名前: ${data.name}
電話番号: ${data.phone}
メール: ${data.email}
希望商品と本数:
${selectedProductsText}
週あたり合計本数: ${totalWeeklyBottles}本
郵便番号: ${data.postalCode}
住所: ${data.address}
備考: ${data.note || "(なし)"}
      `.trim(),
    });

    console.info("lead-notify-mail", {
      messageId: notifyResult.messageId,
      accepted: notifyResult.accepted,
      rejected: notifyResult.rejected,
      to: notifyRecipients,
    });

    const autoReplyResult = await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: data.email,
      subject: "【雪印メグミルク】スローライフキャンペーンお申し込みありがとうございます",
      text: `
${data.name} 様

このたびは、スローライフキャンペーンへお申し込みいただきありがとうございます。
以下内容で受け付けました。

希望商品と本数:
${selectedProductsText}
週あたり合計本数: ${totalWeeklyBottles}本
ご住所: ${data.address}

担当より順次ご連絡いたします。

※このメールは送信専用です。ご返信いただいても確認できない場合があります。
      `.trim(),
    });

    console.info("lead-auto-reply-mail", {
      messageId: autoReplyResult.messageId,
      accepted: autoReplyResult.accepted,
      rejected: autoReplyResult.rejected,
      to: data.email,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "サーバーエラーが発生しました。" },
      { status: 500 }
    );
  }
}
