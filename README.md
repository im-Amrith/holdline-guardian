# Holdline

**The scam warning that follows the money.** Holdline spots a scam as it happens and carries that warning into the person's next payment. Its AI agent then investigates, asks one question, pauses the money and briefs a family member, who decides.

![A paused payment on Asha's phone, the Guardian Agent's log, and the briefing in Hindi on her daughter's phone](docs/img/agent.png)

**[Try the live demo](https://holdline-guardian.onrender.com/demo)** (no login, press **Play the story**) | **[Watch the video, 2:45](https://youtu.be/s_Sww0SS8p8)**

The live copy is on Render's free plan, so the first visit after a quiet spell can be slow while it wakes up.

## The problem

"Digital arrest" and fake-bank callers can stay on the line and dictate a payment. It can look harmless: Rs 1,500 to "R Kumar", note "family". Holdline's own payment check, used alone, lets that through. A call checker can warn, but a frightened person may pay anyway.

Holdline joins the two. In our tests that payment scores 25 out of 100 and is sent. After a scam call scored 85, the same payment scores 79 and is paused.

It is for older people who get these calls, and for the relatives who worry about them.

## What the AI can't do

These limits are in code, not only in the prompt, and are covered by tests.

- **It can't approve or release money, or clear a warning.** It has no tool for any of these. Only a person can.
- **It can't undo a pause made by the built-in rules.** It can only add caution.
- **It can't write its own question.** It picks one of four checked questions, each in English and Hindi.
- **It can't reassure anyone.** Text that calls a payment safe or genuine, adds a link or contains a number that wasn't in the facts is thrown away.
- **It can't hold things up.** After 3 requests or 8 seconds the built-in steps take over, and the log says so.

## Results

Run `npm run eval` to reproduce these. Every miss is in [evals/RESULTS.md](evals/RESULTS.md).

**24 written payments,** 12 scams and 12 genuine:

| | Scams paused | Genuine payments paused |
|---|---|---|
| No warning | 4 of 12 | 2 of 12 |
| 10 minutes after a scam call | 10 of 12 | 7 of 12 |
| ...and with the agent's question | 12 of 12 | 7 of 12 |

The last row assumes people answer truthfully, so it is the best case. A coached person may not. It uses the agent's built-in steps, so it can be reproduced without a key.

We also ran all 24 cases on the live site with real AI. The model handled every case with no errors, 12 of 12 scams and 7 of 12 genuine payments were paused, and no answer released a payment the rules had paused. See [evals/LIVE.md](evals/LIVE.md).

Pausing 7 genuine payments is a real cost. Trusted payees are our first answer to it: after approving a payment, family can say not to pause that person again up to that amount.

**84 labelled messages,** 50 of them scams:

| | Scams caught | False alarms | Precision | Recall |
|---|---|---|---|---|
| Rules only | 47 of 50 | 2 of 34 | 95.9% | 94.0% |
| Rules + Groq | 50 of 50 | 3 of 34 | 94.3% | 100.0% |

This is one run, and AI answers vary. The sets are small, mostly in English and written or collected by us, and the rules were developed alongside many of the messages. This checks that the logic does what is intended. It is not real-world accuracy.

## Features

| Feature | What it does |
|---|---|
| **Call and message check** | Scores a call on speaker, a pasted message, a screenshot or yes/no answers, and says "Hang up now" when it is serious |
| **Warning that follows** | Makes the next payments stricter, then fades over 24 hours |
| **Guardian Agent** | Checks the warning, payment history, amount and wording, asks one question and briefs family |
| **Family decision** | A second phone shows the briefing, every step the agent took and the reasons, with Block and Approve |
| **English and Hindi** | Each phone has its own language, with read aloud when the phone has a voice for it |
| **I already paid** | 1930, the bank, cybercrime.gov.in and a complaint draft filled in by code, not AI |
| **Trusted payees** | Family can stop repeat pauses for one person, up to a limit |

## How it works

![Diagram: a scam call becomes a stored warning, which is used to screen the next payment](docs/architecture.svg)

1. **Hear it.** Built-in rules score the text. With a Groq key, personal details are removed and an AI model gives a second opinion. It can raise the score but only lower it a little, so a message that says "this is safe" can't clear a scam the rules have caught.
2. **Remember it.** A medium or high result is stored as a warning: time, score, source and the names of the tricks. Never the words.
3. **Screen the payment.** Risk combines a new payee, an unusual amount, scam wording and the strongest warning. 50 or more is paused, and so is a payment to someone new of 3 times the usual amount or more.
4. **Investigate.** If a warning is on or the rules paused the payment, the agent runs. The model chooses what to look up, which question to ask and what to tell family. Code decides what the answer means: a risky answer or "not sure" pauses the payment.
5. **Ask family.** Only they can approve, block, clear a warning or trust a payee.

Payees are recognised by UPI ID, not name. Someone first paid during a scam doesn't become "known" because of that payment.

It is a pause, not a lock. The sender can cancel, and can release a paused payment alone after 24 hours if family doesn't answer, or after 1 hour if nobody is linked.

## What is real and what is simulated

| Real | Simulated |
|---|---|
| Scam scoring of anything you type or answer | Moving money. There is no bank or UPI connection |
| The agent, its steps, question and briefing | The sample call, which is a script sent through the same checks |
| Speech, screenshots and AI checks, with a Groq key | The names and example payments on `/demo` |
| Linking two devices, with separate permissions | |

"Play the story" presses the app's own buttons. If AI is off or busy, the built-in steps run instead and the screen says so.

## Responsible AI

- **Privacy.** Message text, transcripts, audio and screenshots are never stored or shown to family. Phone numbers, UPI IDs, card numbers and codes are removed before the text check, but pattern matching misses some names. Sound and screenshots can't be redacted first, so the app says so before you use them.
- **The agent sees less.** It works with [SENDER] and [PAYEE], not names, and never gets the UPI ID or what was said. The note is redacted, which can miss a name.
- **Bias.** Our tests are small and mostly in English. The Hindi was written by AI and has not been checked by a professional translator.
- **Mistakes.** Every pause shows its reasons, and people can cancel, wait or ask family.
- **No accounts.** Each device holds a random token and the server keeps only its hash.

## Limits

- Nobody outside the project has tested it yet.
- The agent's briefing is written by AI and can overstate a detail. The step log and reasons below it come from code.
- It only screens payments in its own demo wallet. Real use would need a bank or UPI app to build it in.
- A web page can't listen to a phone call directly. The call has to be on speaker near a device with Holdline open.
- A scammer could coach someone to answer wrongly or to link a fake "family member". Once a guardian is linked, the protected person can't replace them.
- The guardian must keep the page open to be alerted.
- Our Groq key allows a limited number of AI requests a day. After that the rules run alone and the app says so.
- Data is one JSON file. On Render's free plan it is lost on every restart.

## Run it

Needs Node 22 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000. For the AI check and listening, put `GROQ_API_KEY=...` in `.env.local`. Without it everything else works and the app says what is off.

```
npm test
npm run typecheck
npm run eval
npm run eval:agent   # lets the model run the payment cases; needs a key
```

Deploy as one Node web service on Render with `render.yaml`. It won't work on serverless hosts, because the store needs one running process.

Built with Next.js, React, TypeScript, Tailwind CSS, Vitest and Groq (gpt-oss-120b, gpt-oss-20b, Qwen and Whisper).

## What is new since December 5, 2026

Holdline itself was started on December 26, 2026. **New work:** warnings that follow the person into a payment, the fading and before/after risk, the Guardian Agent, one-question checks, Hindi and read aloud, screenshot reading, "I already paid" help, trusted payees, two linked phones, the payment flow, the server, every screen and the payment tests.

**Older work, from Amrithesh's own earlier projects:**

- From [SecondLook](https://github.com/im-Amrith/secondlook) (November 2026): the scam detection code in `lib/detect` (rules, call analysis, yes/no questions, redaction, the message-check prompt and score merging), lightly adapted, and 32 labelled test messages.
- From [Shield](https://github.com/im-Amrith/shield-paypal-ai) (November 2026): the idea of holding a payment for a relative, the starting point for the risk formula, the first 16 scam rules and 52 labelled test messages.

## Who did what

**Amrithesh S Menon** came up with the project, wrote the brief, managed the work and tested the app. **Yajushi Vudatha** helped plan the project, shape its features, test the app and evaluate the results.

Claude, through Claude Code, wrote most of the code, the Hindi, the tests and this documentation. The video's narration is computer-generated.

## License

Apache-2.0. See [LICENSE](LICENSE).
