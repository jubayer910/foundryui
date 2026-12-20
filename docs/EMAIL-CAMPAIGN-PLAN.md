# ফ্রি ইউজারদের ইমেইল ক্যাম্পেইন: Nuvio লঞ্চ (আপডেট ১৮ ডিসেম্বর ২০২৬)

যারা সাইন আপ করেছে কিন্তু এখনো কেনেনি, তাদের একটা ইমেইল: নতুন সিস্টেম **Nuvio** (No. 12), প্রায় প্রতি সপ্তাহে নতুন সিস্টেম আসছে, আর Lifetime $59 (Dec 22 পর্যন্ত, তারপর $99)।

- ইমেইল (অনুমোদিত): `docs/emails/dec-2026-nuvio-launch.html`
- ছবি: `apps/web/public/email/nuvio-*.jpg`, **পরের deploy-এর পর** লাইভ হবে (https://ingotui.com/email/...)

---

## ১. কাদের পাঠাব (১৮ ডিসেম্বরের হিসাব)

| | সংখ্যা |
|---|---|
| **পাঠানো যাবে** (ফ্রি, কিছু কেনেনি, আনসাবস্ক্রাইব করেনি) | **637** |
| এর মধ্যে ইমেইল ভেরিফাইড (ব্যাচ ১) | 365 |
| বাকিরা (ব্যাচ ২) | 272 |

লিস্ট শুধু আপনার কম্পিউটারে, git-এ নেই:
- `~/Documents/Ingot-email-lists/nuvio-batch1-verified.csv`
- `~/Documents/Ingot-email-lists/nuvio-batch2-rest.csv`

কলাম: `email, first_name`। যাদের নাম নেই, ইমেইলে "Hi there" যাবে।
যারা কিনেছে (purchase paid/granted) আর যারা আনসাবস্ক্রাইব করেছে (email_optout), তারা বাদ।

---

## ২. প্ল্যাটফর্ম: Resend Broadcasts (মার্কেটিং)

- সাইটের transactional API দিয়ে **না** (দিনে ১০০ লিমিট, তাহলে লগইন কোড আটকে যাবে)।
- Broadcasts ফ্রি প্ল্যানে ১,০০০ কনট্যাক্ট পর্যন্ত: আমাদের 637, খরচ $0।
- Resend নিজেই আনসাবস্ক্রাইব সামলায়। HTML-এ `{{{RESEND_UNSUBSCRIBE_URL}}}` আর `{{{FIRST_NAME|there}}}` বসানো আছে।

---

## ৩. পাঠানোর আগে যা বাকি

| কাজ | কে |
|---|---|
| ফুটারে পোস্টাল ঠিকানা (`[POSTAL ADDRESS: ...]` বদলাবেন) | আপনি |
| সাইট deploy, যাতে nuvio-*.jpg লাইভ হয় | আপনি "deploy" বললে আমি |
| Resend-এ CSV ইমপোর্ট, টেস্ট, Send | আপনি (আমি পাশে থেকে মিলিয়ে দেব) |

---

## ৪. Subject (একটা বাছবেন)

1. **Meet Nuvio, design system No. 12** (সোজা, লঞ্চ-ফোকাস, সাজেস্টেড)
2. New: Nuvio, a calm UI kit for AI marketing tools
3. Nuvio is out, and Lifetime is $59 until Tuesday

Preview text HTML-এর ভেতরেই আছে: "New design system for AI marketing tools, and Lifetime is $59 until Tuesday."

প্রেরক: **Jubayer from Ingot UI** <jubayer@ingotui.com>, রিপ্লাই সরাসরি আপনার কাছে।

---

## ৫. Resend-এ ধাপে ধাপে

1. resend.com → **Audience** → Contacts → **Import CSV** → `nuvio-batch1-verified.csv`। `first_name` কলাম First name ফিল্ডে ম্যাপ করুন। একটা Segment বানান: "Nuvio launch – batch 1"।
2. একই ভাবে `nuvio-batch2-rest.csv` → Segment "Nuvio launch – batch 2"।
3. **Broadcasts** → Create → From: Jubayer from Ingot UI <jubayer@ingotui.com> → Subject দিন → Editor-এ HTML মোড → `dec-2026-nuvio-launch.html`-এর পুরো কোড পেস্ট।
4. **Test**: নিজের Gmail-এ পাঠান। মোবাইল + ডেস্কটপে দেখুন: ছবি আসছে, নাম বসছে, সব বাটন ঠিক পাতায় যাচ্ছে, দাম $59 / $99 সাইটের সাথে মিলছে, Unsubscribe কাজ করছে।
5. **Send**:
   - দিন ১: শুধু ব্যাচ ১ (365 ভেরিফাইড), বাংলাদেশ সময় রাত ৮টা।
   - পরের দিন Resend-এ bounce দেখব। ৪%-এর কম হলে ব্যাচ ২ (272) পাঠাবেন।
   - ডিল Dec 22 সকাল (UTC 09:04)-এ শেষ, তাই দুই ব্যাচই **Dec 20-21-এর মধ্যে** যেতে হবে।
6. ফলো-আপ: ডিল শেষের আগে একটাই ছোট "শেষ দিন" ইমেইল, শুধু যারা এর মধ্যে কেনেনি। আমি নতুন লিস্ট বের করে দেব।

---

## ৬. যা কখনো করব না
- যারা কিনেছে বা আনসাবস্ক্রাইব করেছে, তাদের পাঠাব না।
- "দাম কমেছে" লিখব না। ভুয়া জরুরিতা, ভুয়া সংখ্যা বা রিভিউ দেব না।
- সাইটের transactional রাস্তায় একসাথে শত শত ইমেইল পাঠাব না।
- আপনার অনুমোদন ছাড়া একটা ইমেইলও যাবে না।

সূত্র: [Resend pricing](https://resend.com/pricing), [Resend account quotas and limits](https://resend.com/docs/knowledge-base/account-quotas-and-limits), [Resend Audiences](https://resend.com/blog/manage-subscribers-using-resend-audiences)
