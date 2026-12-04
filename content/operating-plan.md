# Fraktal on X: the operating plan

Source of truth for the "Operating plan" and "Action checklists" sections of the site. Every rule points to a claim (C1–C51) or hypothesis (H1–H10) in `content/report.md`. Where a rule is our judgment rather than a finding, it says "Our call". Window: Luka's 60 days, Tue 1 Dec 2026 to Fri 29 Jan 2027. Written 3 Dec 2026.

## The idea in one line

Replies build relationships; original posts and quote posts carry reach. X's 2026 code only lets originals and quotes travel to strangers (C3, C4), and it gives small accounts a push on each new original for its first 2 hours or 200 impressions (C5). So every founder replies every day to meet the right people, and posts at least one strong original every day to reach new ones.

## Who posts

| Account | Job | Notes |
|---|---|---|
| Nick | Product. Shows how he runs seven businesses with Fraktal. | Personal account. |
| Luka | CEO, go-to-market. Owns the weekly "Trust" format. | Personal account. |
| Bojan | CTO. Owns "Views" clips with Jovan; shares skills and blueprints people can copy. | Personal account. |
| Jovan | Design, X lead. Owns "Downloads" walk-throughs, the reply system, Spaces and measurement. | New English account, or a renamed dormant one only if its followers are already English-speaking and AI- or tech-adjacent (H10). |
| Fraktal company account | Launches, release notes, the download link, reposts of founders' best posts. | New account. Its own words, never copies of founders' posts (C22, C50). |

X is the main channel for power users and AI-forward terminal users, and a weak one for chat-app users (C39, C40). Downloads get tracked by channel from download day so we can see this in our own numbers.

## Week 1 set-up (3 to 9 December)

1. **Profiles first.** Real photo, real name, a plain bio with the words people search for ("Claude", "ChatGPT", "agents", your role at Fraktal) and a link. Accounts with no photo or no confirmed email or phone get dropped from some people's notifications (H7). Fuller profiles went with faster follower growth (C33). {Updated 4 Dec 2026} The bio's keywords are read by X's content model too: its post-embedding renderer writes the author's bio into what the model reads (C10).
2. **Pinned post.** An original: what Fraktal does, with a short demo clip.
3. **Premium, in X's order (C19).** Finish the profile, then don't change photo, name or handle for more than 3 days, verify a phone number, then subscribe to Premium ($8 a month on web). X lead first, then every founder who replies daily. Buy it for reply placement, higher daily limits and analytics, not for feed reach: there is no explicit Premium weight in the 2026 ranking code (C10, C18, H1). {Updated 4 Dec 2026} X's content model does read the author's subscription tier, with no explicit weight, so a learned effect can't be ruled out. For the company account, check X's Premium Business and Organizations pages before buying (open question).
4. **A new account's first 72 hours** go to set-up, following and listening, not outreach. Accounts younger than 72 hours are hidden from some people's notifications (C14).
5. **Reply list.** Build a private X List of accounts to reply under. Seeds: the 42 accounts on Luka's audience pages plus AINews's public list of 544 AI accounts (C40). Validate the seeds first: sample about 200 followers per seed through the X API (about $84) and keep the ones whose followers fit our ICP (Week 1 test).
6. **Follow on purpose.** A small, ICP-dense set; follow back followers who fit; never mass-follow or follow-churn. X caps follows at 400 a day and bans aggressive following (C21, C22, H2).
7. **Under the Hood.** Each founder checks X's Under the Hood page for labels on their account (open question, weekly).
8. **Pre-register** the baseline and the three main tests (see Measurement) in a dated document before the data comes in (C44).

## The daily routine: 15 conscious minutes

{Updated 4 Dec 2026} Never a dark day; never a dark week. Weeks without posts underperformed in the largest dataset, and per-post engagement did not rise with volume (C30). So Nick, Luka and Bojan keep a short daily habit, and Jovan and the company account carry the volume. The numbers are a starting point that our own data will adjust (H3).

**Nick, Luka and Bojan: 15 conscious minutes a day, async**

| What | How much | Why |
|---|---|---|
| Original post or quote post, in your own words | 1 a day | Only originals and quotes reach strangers (C3, C4). |
| Thoughtful replies under posts from the reply list | 3 to 5 a day | Replies put a small account in front of the exact people in a conversation; they reach strangers only under the post they answer (C3, C20). Above 250,000 followers a model scores every reply, so quality beats volume (C11). |
| Answer comments on your own posts | Every substantive one, inside the post's first 2 hours when you can | The push window is 2 hours and a post's For You life is 48 hours (C5, C8). Replies from the followed account were the strongest reason people stayed followed (C32). |

**Jovan and the company account carry the volume**

| Account | Job |
|---|---|
| Jovan (X lead) | The reply system: 8 to 12 substantive replies from the reply list. 1 to 3 originals or quotes, spaced hours apart (C9). Answer comments, check Spaces search, log the day. |
| Company account | Launches, release notes, the download link and quotes of the founders' best posts, in its own words (C22, C50). |

**When to post**
- Post originals 15:00–17:00 Belgrade time, which is 9–11 a.m. US Eastern in winter (Our call).
- Stay around for the next 2 hours when you can, to answer comments while the push lasts (C5, H4).
- The vendor data on best times disagrees, so other windows stay a test (C42).

**Reply rules**
- Mix target sizes: a few accounts above 250,000 followers, most between 10,000 and 250,000 (Our call, from C11). Above 250,000, a Grok model scores every reply and a zero sticks; new accounts have no exemption (C11).
- Be early and specific: add a number, a screenshot, a real experience. Earn the author's reply; replies the author answered rank higher (C20).
- Type replies by hand in the official X app. X logs whether a reply was pasted (C13).
- Never two founders in the same sub-thread under an account above 180,000 followers. That is exactly what X's coordinated-reply check flags (C12).
- When a reply exchange goes well, turn it into a quote post with your own take: that is how a reply becomes reach (C4).

**Publishing rules**
- Publish important posts when you can stay online for the next 2 hours.
- Put the download link in the first reply or the profile, not the main post, until our test says otherwise (C23, C28).
- Default to text and screenshots; short demo clips for Views (C41).

## What we post

Practical value spread as well as awe and nearly as well as anger in the best-known virality study (C35). The outrage premium is a political and public-figure effect (C36). So our posts are useful, surprising or both, never hostile.

| Format | What it is | Owner | Evidence |
|---|---|---|---|
| Demo clip ("Views") | 20 to 30 seconds of something people didn't think was possible yet, product working from the first second. Test a named reference ("GitHub as a swipe feed") against a plain description. | Bojan with Jovan, twice a week | Every documented AI-tool spark was a short screen recording (C45); a named reference lifted one account from 12,922 to 623,163 views (C46). |
| How-I-use-it walk-through ("Downloads") | Thread or long post: from the first screen to the first agent, with real detail. | Jovan, weekly from download day | The Claude Code lead's how-I-use-it thread: 8,255,708 views, 1.24% bookmarked (C46). |
| Usable artifact | A skill, template or agent blueprint people can copy and use today. | Bojan, Nick | Copying the link is the heaviest positive weight in the code (20; a like is 0.708) (C1). |
| Numbers post | A real milestone and how we got there, once we have numbers. | Luka, Nick | Lovable's "$4m ARR in 4 weeks, this is how we did it" thread: 1,211,957 views (C46). |
| Trust | One rule a week on slides, Luka's face in the corner. | Luka, weekly | Keeps Luka's plan; measured on fitting followers. |
| Same-day take | A reaction to a Claude, ChatGPT or Codex release or limit change, posted the same day. | Whoever is first | Posts leave For You after 48 hours (C8); the niche's "trends" are product events we can watch for (H9). |

**Ideas per founder (to be written in each founder's own words; never shared copy, C22)**
- Nick: "This week my agents ran seven businesses while I was away from my desk. Here is what each one did, and the one that went wrong."
- Luka: "How I plan a week of go-to-market with agents: the exact setup."
- Bojan: Luka's draft "I asked Fraktal to show me GitHub as a swipe feed. Now I doomscroll repos like it's TikTok." Plus a skill people can copy.
- Jovan: "From the first screen to the first agent in under two minutes" walk-throughs, and design breakdowns of how the agents ask before anything goes out.

**Avoid:** hostility toward any group (C36), off-topic promotion to strangers (the biggest weights are penalties: report −234, mute −58.8, not interested −55.72, C2), links in the main post (C23), identical posts across accounts (C22), anything that reads as scraping people's data (Treg's People API film drew more quote posts than reposts, most calling it doxxing, per Luka's teardown).

## Practitioner tactics (anecdotal)

{Updated 4 Dec 2026} **Anecdotal: one practitioner's playbook, via Luka's research; numbers self-reported, not verified by us.** Rob Hallam (SuperX) and Dickie Bush describe how they grew on X. None of this is graded evidence; we use it as tests, not rules.

- **A story to follow.** Pin a goal with a number and the stakes, so people have a reason to come back. Four shapes: a failure, a bet, a journey with a number, a before-and-after.
- **Sequences.** Entertain, then teach, then show the result, then invite.
- **Outliers.** Study posts that did at least 5× their author's usual views, from accounts a bit ahead of you.
- **Repackage what worked** with a new hook.
- **Test short ideas** and expand the ones that get real replies (Dickie Bush).

Self-reported, we couldn't verify it: Rob Hallam says a meme got 7.4M views and 1 customer, while a feature post got 17k views and about 20 customers. His claim that video got 10× the reach of text conflicts with Buffer's 2026 data and X's code, where video is weighted 0 (C1, C41), so it stays a test.

Sources: [Rob Hallam on Starter Story](https://www.youtube.com/watch?v=VYT-ip21P08), [Rob Hallam's 90-day plan interview](https://www.youtube.com/watch?v=F6yp_7a_R7w), [Rob Hallam: How to actually grow on X](https://robhallam.beehiiv.com/p/how-to-actually-grow-on-x), [Dickie Bush interview](https://www.youtube.com/watch?v=jSmentSQsxA).

## Same-day news lane

- Watch: @ClaudeCodeLog (every Claude Code change), AINews (daily AI recap), X keyword alerts for "Claude", "ChatGPT", "Codex", "agents" (C40, H9).
- When something ships, one founder posts a same-day take within hours; others reply or quote in their own words.
- Posting stays manual: X bans automated posting about trending topics (C22).

## Spaces playbook

Spaces are a relationship tool and a source of clips until our data says more. No study links Spaces to followers or customers (C49).

1. **From week 1: speak in other people's Spaces.** Find them daily with the X API Spaces search for "Claude", "Codex", "agents" ($0.005 per Space). Followers of every speaker see the live Space at the top of their timeline, and non-anonymous listeners show to their own followers (C25). Listen non-anonymously.
2. **Host when an ICP guest with an audience is booked**, not at a follower count. A small host's own followers are the smallest part of a Space's reach (H8).
3. **How to host:** from a recent iOS app; schedule ahead so people get reminders; put "Claude", "ChatGPT", "Codex" or "agents" in the title (the API finds Spaces only by title, C25); record; download the recording; clip and transcribe outside X; post the best clips as originals.
4. **Format (Our call):** a recurring themed show, one guest per episode, on how operators run real work with agents. Guests are operators whose followers are our ICP.
5. **Stop rule:** after four hosted Spaces, compare ICP-fit follows and sign-ups in the 48 hours after each with the 48 hours before, against the same hours spent replying. If replies win, Spaces drop to listening and speaking only.

## Guardrails

- Each founder writes in their own words. No shared copy, no identical posts across accounts (C22).
- No engagement pods. Don't ask friends to like or repost: X says in its code that engagement on posts reached through a group chat has no ranking effect (X's claim, not verified), and exchanging engagement is banned (C16, C22).
- No automated likes, replies or follows. Fraktal's agents never post, reply or like from founder accounts (C22).
- Type replies by hand; never two founders in one sub-thread under a 180k+ account (C12, C13).
- Weekly: Under the Hood check per account; diff X's published ranking defaults (param.rs) and re-plan if the push window, the mutual-follow boost or reply settings change.

## Measurement

- **Primary metric: ICP-fit new followers per week**, judged by bio against written rules (role words plus tool words such as Claude, ChatGPT, Codex, agents). Two founders classify independently and log disagreements.
- **From download day: downloads by channel**, with a distinct link per format and channel.
- **Secondary:** profile visits per 1,000 impressions, bookmarks, and how often authors answer our replies.
- **Method (C44):** first 14 days as a baseline; then 2-day blocks randomized per founder on a schedule made in advance; weekly medians, never averages of views; pre-registered decisions. With four founders, only differences of about 1.3× to 1.8× or more will show, so we run at most three main tests at once:
  1. Reply-heavy days vs original-heavy days, on ICP-fit followers.
  2. Reply targets above 250k vs 10k to 250k followers, on profile visits per reply and ICP-fit follows.
  3. Do views predict downloads? Downloads per 1,000 impressions by format and channel.
- **Decisions on Fridays, from block medians.** Never drop a format on one week's data.

## The 60 days

| When | What |
|---|---|
| 3 to 9 Dec | Set-up week: profiles, Premium order, reply list and seed validation, follow lists, pre-registration. Speak in Spaces from now on. |
| 7 to 20 Dec | Baseline: daily routine on every account, everything logged. |
| From 21 Dec | Randomized 2-day blocks start for the three main tests. |
| 24 Dec to 1 Jan | Holidays: many readers away. Keep the daily minimum; the randomized blocks spread the disruption across both arms. |
| Wed 30 Dec | Day-30 review: keep or change each format on a month of numbers. |
| January | Host Spaces once a guest is booked; stop rule after four. Second weekly slot for the best format. |
| Fri 29 Jan | Day-60 review: what we measured, the next 60 days on one page. |

## Action checklists

**Jovan (X lead)**
- This week: decide new vs dormant account; set up profile; wait 3 days, then Premium; build the private reply List; run the seed validation; write the follower-classification rules; pre-register the baseline and tests.
- Every day: 8 to 12 replies; 1 to 3 originals or quotes; post originals 15:00–17:00 Belgrade; answer comments within 2 hours; check Spaces search; log the day.
- Every week: one Downloads walk-through (from download day), speak in one Space, Friday review of block medians, Under the Hood check, param.rs diff.

**Luka (CEO)**
- This week: profile check; Premium in X's order; first Trust episode; start the reply routine.
- Every day: 1 original or quote, in your own words; 3 to 5 thoughtful replies from the reply list; answer the comments on your posts; post originals 15:00–17:00 Belgrade and stay around for 2 hours when you can.
- Every week: one Trust episode; speak in one Space; join the Friday review.

**Nick (product)**
- This week: profile check; Premium; first "how I run seven businesses" walk-through.
- Every day: 1 original or quote, in your own words; 3 to 5 thoughtful replies from the reply list; answer the comments on your posts; post originals 15:00–17:00 Belgrade and stay around for 2 hours when you can.
- Every week: one usage post with real numbers or a real failure; speak in one Space; book Space guests and partners.

**Bojan (CTO)**
- This week: profile check; Premium; first Views clip; first skill or blueprint people can copy.
- Every day: 1 original or quote, in your own words; 3 to 5 thoughtful replies from the reply list; answer the comments on your posts; post originals 15:00–17:00 Belgrade and stay around for 2 hours when you can.
- Every week: two Views clips (with Jovan); one usable artifact; speak in one Space.

**Company account**
- Launches, release notes, the download link, and reposts or quotes of founders' best posts, always in its own words.
