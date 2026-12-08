# Does a 23-day deal make people wait? (Dec 8, 2026)

The worry: the year-end deal runs until Dec 31, the top bar shows "Ends in 23d", and people think "I'll buy later". Since the $59 deal started on Dec 7: 0 sales on Dec 7, and 0 so far today.

Short answer: **the worry is mostly right, but it is not the only cause.** The research supports it: a long deadline gives people no reason to buy today, and most buying happens at the start and the end of an offer. Two of our own mistakes make it worse: we never told our audience the deal started, so there was no "start" spike, and yesterday's traffic was mostly people looking for free components.

---

## 1. What the research says

### A longer deadline means fewer people act
- **Shu and Gneezy, "Procrastination of enjoyable experiences"** (Journal of Marketing Research, 2010). People got café gift certificates. Those with a short expiry (about 3 weeks) were redeemed by roughly 3 times as many people as those valid for 2 months (around 30% against under 10%). People with more time felt *more* sure they would use it, and then didn't. The most common reason given was "I kept thinking I could do it later." The exact numbers differ slightly between write-ups, so treat the size as approximate. The direction is consistent. ([Freakonomics summary](https://freakonomics.com/?p=8803), [The National](https://www.thenationalnews.com/business/a-message-to-you-take-the-time-to-smell-the-roses-1.540546))
- **What this means for us:** "Ends in 23 days" tells a visitor that today is not the day. People who planned to buy will buy closer to Dec 31, and some will forget.

### Buying clusters at the start and the end (the U-shape)
- **Kuppuswamy and Bayus** studied thousands of Kickstarter projects. Backers mostly join **in the first and last week**, with a flat middle. That held for small and big goals, successful and failed projects, and every category. Their explanations are attention at launch, updates, and the deadline. ([Kenan Institute](https://kenaninstitute.unc.edu/?p=2225), [later study on funding dynamics](https://www.uni-trier.de/fileadmin/fb4/prof/VWL/EWF/Research_Papers/2015-09.pdf))
- **What this means for us:** we are now in the **flat middle** of a 24-day offer. And we skipped the start spike: nobody on our list was told the deal started.

### Online, a countdown clock alone doesn't do much; a real reason does
- **Hmurovic, Lamberton and Goldsmith, "Examining the efficacy of time scarcity promotions in online retail"** (Journal of Marketing Research, 2023). Online shoppers are used to fake "limited time" offers, so a countdown often adds nothing. In their tests a countdown clock never made people pay more or buy more than the same offer without one. What helped: **a shorter window**, and **a real outside reason for the deadline**, such as Christmas or a birthday. Overusing time limits makes people stop reacting to them. ([Wharton](https://knowledge.wharton.upenn.edu/article/why-online-shoppers-arent-falling-for-exploding-deals/), [AMA](https://www.ama.org/2023/11/08/limited-time-offers-are-a-marketing-mainstay-but-online-consumers-arent-interested/), [Vanderbilt](https://business.vanderbilt.edu/news/2023/05/19/should-retailers-reconsider-online-flash-sales/))
- **What this means for us:** "Year-end" is a good, real reason, so keep it. A 23-day ticking clock is the weak part. It is long, and it looks like the clocks people have learned to ignore.

### What founders report (anecdotes, not controlled data)
- A founder who ran a 48-hour launch sale said buyers emailed "I bought because I didn't want to miss the deal." ([Stacking the Bricks](https://stackingthebricks.com/the-heavy-metal-launch-curve/), [Indie Hackers](https://www.indiehackers.com/post/how-i-made-7x-more-sales-with-my-second-product-launch-by-changing-a-few-simple-things-e88f48c707))
- Many lifetime-deal founders use **price steps** (for example $29 for the first 100, then $49) and show the next price. They say showing "what it costs next" is what moves people. ([Indie Hackers: lifetime deal pricing](https://www.indiehackers.com/post/lifetime-deals-pricing-998cc7f7a4), [pattern write-up](https://onepage-research.sliplane.app/lessons/pricing/price-p94))
- One caution: the "people defer when choices are hard" finding (Tversky and Shafir, 1992) did not hold up in a large 2023 replication ([Management Science](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2022.4484)). So don't blame "too many choices". With Pro removed we only have Lifetime and Team, which is already simple.

---

## 2. What our own numbers say

Paid orders per day (from the database, UTC):

| Period | Price | Orders a day |
|---|---|---|
| Nov 19–30 (launch deal) | $49 | 4–6 most days, 9 on Black Friday (Nov 27), 7 and 6 on the last two days |
| Dec 1–6 | $99 (deal off) | 1–3 |
| Dec 7–8 so far (year-end deal) | $59 | 0 |

Checkouts started per day: about 30 a day at Black Friday, then 9–19 a day in December. 10 on Dec 7.

What this shows:
1. **Dec 7 had 10 checkouts and 0 payments.** At our usual 10–25% checkout-to-paid rate, a zero day happens about 1 day in 5. One day proves nothing, but two or three would.
2. **The deal started quietly.** The Nov deal had an audience (launch, AppSumo, X). The year-end deal went live with no email and no post, so there was no start spike.
3. **Yesterday's 628 visitors were mostly people looking for free components** (50% from one X post about a free Montra screen). The offer box added today is aimed at them.
4. **The visible price went $49 → $99 → $59 in 8 days.** Anyone who saw $49 last week sees $59 as a price *increase*, not a deal. Some will also wait for it to drop back.

---

## 3. Options

All of these are honest: real dates, real prices, nothing fake. Pick one main option. Option D goes with any of them.

### Option A: Price steps instead of one long deadline (recommended)
Keep the year-end deal, but make the price rise in real weekly steps:

| Dates | Lifetime |
|---|---|
| Now – Dec 14 | $59 |
| Dec 15 – Dec 24 | $69 |
| Dec 25 – Dec 31 | $79 |
| From Jan 1 | $99 |

- There is always a **real deadline less than a week away** ("$59 until Sunday, then $69"). The 23-day wait never shows.
- The top bar says "Lifetime $59 until Dec 14, then $69", and the countdown runs to the **next step**, not to Dec 31.
- Every step is a real reason to email and post.
- People who already paid $59 are fine, because the price only goes up.
- **Cost:** some work in admin and code. The deal system has one deal price and one end date today, so it needs either a price schedule or manual edits on Dec 15 and Dec 25 (Creem product price plus admin).

### Option B: Shorter deal
End the year-end deal on **Dec 20** (12 days from now) instead of Dec 31, and say so now.
- Cuts the wait by half. Simple: change one date in admin.
- **Rule:** once announced, never extend it. Extending teaches buyers that deadlines aren't real.
- **Cost:** the Christmas-to-New-Year window loses the deal price. That week is slow for B2B buyers anyway.

### Option C: Keep Dec 31, change how we show it
- Take the countdown off the top bar until the **last 3 days** (Dec 29–31). Until then show "Year-end price, until Dec 31", which is the reason without the long ticking clock.
- Put the countdown back for the last 72 hours, when it actually pushes people.
- **Cost:** almost none, just two admin settings. **Weakness:** it removes a negative signal but adds no reason to buy today.

### Option D: Tell people, at the start and the end (do this with A, B or C)
The U-shape needs a start and an end. We skipped the start.
- **Email 1 (now):** to free users who opted in to offers. "The year-end price is on: Lifetime $59 until …". This creates the missing start spike.
- **Email 2:** the day before each step (Option A), or 48 hours before the end (B or C).
- **Email 3:** a last-day email to people who started checkout and didn't pay. Creem cart recovery already does this for the deal product.
- Post the same moments on X, linking to /pricing rather than a free component.
- Stay inside Resend's limits: send in batches across the day, only to people who didn't opt out, with an unsubscribe link (the campaign plan from Dec 7).

### Option E: A real spots cap instead of time
"Next 100 buyers at $59, then $69", with a live count of spots left.
- Real scarcity works without a clock.
- **Weakness:** at 1–3 sales a day, "87 of 100 left" looks empty and can hurt. Only worth it once sales are higher. Not now.

---

## 4. Recommendation

1. **Option A (price steps) plus Option D (emails at each step).** It turns one 23-day wait into three short, real deadlines, and gives a reason to email every week.
2. If you want something today with no code: **Option C now** (hide the long countdown, show "until Dec 31") **plus Email 1**, then decide on steps after 3 days of data.
3. **Hold everything else still.** Don't change price, layout or plans again before the next step. Otherwise we can't tell what worked.

### Two things to watch
- **The price history problem.** Visitors saw $49, then $99, then $59. Don't go below $59 again before January. It would teach people to wait for the next drop.
- **The struck-out $99.** Showing ~~$99~~ next to $59 is honest only if the price really goes back to $99 after the deal. Under EU rules the "was" price should be the lowest price of the last 30 days, which was $49. So for EU visitors the struck price is a risk. Safer wording: "then $99 from Jan 1" instead of a strike-through.
