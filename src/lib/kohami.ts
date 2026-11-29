// Kohami the hamster teacher, the guide of the Korean in Real Life books.
// Tips and notes are quoted from the books (marketing-kit/02_excerpts/kirl-kohami-tips.md);
// scene images come from Korean-In-real-life/20-images/hamster/cleaned → public/kohami/<chapter>.jpg.

export interface KohamiChapter {
  /** Book chapter the text comes from. */
  source: string;
  tip: string;
  note: string;
}

export const KOHAMI: Record<string, KohamiChapter> = {
  ch01: {
    source: "Vol.1 ch.1",
    tip: "Add a Korean keyboard to your phone today (on most phones it’s called Korean – 2-Set or 두벌식). Consonants sit on the left, vowels on the right, and the phone builds the blocks for you. Typing every new word you learn is the easiest writing practice there is.",
    note: "You just read your first Korean letters out loud: the hardest step, and you took it. Hangul was built to be learned in a single day, and now it’s yours for life.",
  },
  ch02: {
    source: "Vol.1 ch.2",
    tip: "When in doubt, end with -요. Add 요 to a casual form and it becomes polite: 고마워 → 고마워요 (go-ma-wo-yo). It’s the safest level for strangers, shop staff, and anyone you’ve just met.",
    note: "Korean puts the verb last and glues words together with particles — odd at first, rock-solid once it clicks. You’ve got the skeleton now; everything else is just filling it in.",
  },
  ch03: {
    source: "Vol.1 ch.3",
    tip: "Picking up the phone? Koreans don’t answer with 안녕하세요. They say 여보세요 (yeo-bo-se-yo), the “hello” used only for phone calls. Use it once and you’ll sound instantly more natural.",
    note: "안녕하세요 going in, 안녕히 가세요 going out. You can now open and close any conversation in Korea. Small words, big doors. 잘했어요!",
  },
  ch04: {
    source: "Vol.1 ch.4",
    tip: "Some older Koreans won’t ask your age directly. Instead they ask your zodiac animal: 무슨 띠예요? (mu-seun tti-ye-yo?, “What’s your zodiac sign?”). It’s a polite, roundabout way to work out your age, so look up your birth-year animal before you go. Born in 1995? You’re a pig: 돼지띠예요 (dwae-ji-tti-ye-yo).",
    note: "Name, country, job, age. You can introduce yourself to anyone now. Koreans will love that you tried in Korean, mistakes and all. Keep going!",
  },
  ch05: {
    source: "Vol.1 ch.5",
    tip: "Phone numbers are read digit by digit with Sino-Korean numbers, and zero is 공 (gong). So 010-1234-5678 becomes 공일공, 일이삼사, 오육칠팔 (gong-il-gong, il-i-sam-sa, o-yuk-chil-pal). Practice yours; you’ll need it for deliveries and reservations.",
    note: "Two number systems is the part everyone dreads, and you just got through it. Counting, time, and prices are all yours now. Deep breath; you earned it.",
  },
  ch06: {
    source: "Vol.1 ch.6",
    tip: "On buses, tap your T-money card when you get off as well as when you get on. Skip the tap-out and you lose the free transfer to your next bus or subway. In a crowd, a quick 내릴게요! (nae-ril-ge-yo, “I’m getting off!”) clears the way.",
    note: "Subway, bus, taxi. You can get anywhere in Korea and ask the way if you’re lost. The whole city just opened up to you. 화이팅!",
  },
  ch07: {
    source: "Vol.1 ch.7",
    tip: "Can’t decide? Ask the staff: 뭐가 제일 맛있어요? (mwo-ga je-il ma-si-sseo-yo?, “What’s the best thing here?”). Most owners love that question, and it often gets you the dish locals actually order.",
    note: "Ordering food may be the most useful Korean you’ll ever speak. 잘 먹겠습니다 before, 잘 먹었습니다 after, and everything tastes better when you ask in Korean.",
  },
  ch08: {
    source: "Vol.1 ch.8",
    tip: "Bargain only at traditional markets and street stalls; department stores, chains, and convenience stores have fixed prices. A smile and 조금만 깎아 주세요 (jo-geum-man kka-kka ju-se-yo, “Just a little discount, please”) works far better than hard haggling, and paying in cash helps.",
    note: "Markets, stores, and a little friendly bargaining. You’re ready to shop like a local now. Remember: a smile and 깎아 주세요 go a long way.",
  },
  ch09: {
    source: "Vol.2 ch.1",
    tip: "Never put 님 on your own title. You introduce yourself as 김민수 대리입니다 (gim-min-su dae-ri-im-ni-da), not 대리님. 님 is the respect you give other people, so using it on yourself sounds like you’re bowing to yourself.",
    note: "Welcome back. Volume 2 is about the Korea between the words, and there’s no better place to start than work and school, where titles and hierarchy run everything.",
  },
  ch10: {
    source: "Vol.2 ch.2",
    tip: "Pharmacy closed? Korean convenience stores sell a small set of over-the-counter medicines around the clock: fever reducers, cold medicine, digestive aids, and pain-relief patches. Ask at the counter: 감기약 있어요? (gam-gi-yak i-sseo-yo?, “Do you have cold medicine?”).",
    note: "Describing pain in a new language is scary, but now you can walk into a pharmacy or clinic and be understood. 어디가 아파요? You can finally answer that.",
  },
  ch11: {
    source: "Vol.2 ch.3",
    tip: "Once you’re on 반말 terms, Korean friends call each other by name plus -아 or -야: a name ending in a consonant takes 아 (지은 → 지은아, ji-eu-na), a name ending in a vowel takes 야 (민수 → 민수야, min-su-ya). Use it only after the friendship goes casual.",
    note: "밥 먹었어요? isn’t really about food. It’s how Koreans say ‘I care about you.’ You’re learning the warmth, not just the words. That’s real friendship Korean.",
  },
  ch12: {
    source: "Vol.2 ch.4",
    tip: "At small restaurants and markets you’ll hear customers call the staff 이모 (i-mo, literally “aunt”) or 사장님 (sa-jang-nim, “boss”). It’s warm, respectful, and completely normal. If you’re unsure, 저기요 (jeo-gi-yo, “excuse me”) is always safe.",
    note: "Honorifics scare every learner, but you just tamed the three speech levels that matter. Knowing when to use 요 versus 습니다 is a quiet superpower. 잘했어요!",
  },
  ch13: {
    source: "Vol.2 ch.5",
    tip: "Touched by a small kindness? Say 감동이에요 (gam-dong-i-e-yo, “I’m so moved”). Koreans use it for everyday gestures too, like a friend remembering your birthday or a colleague bringing you coffee.",
    note: "기뻐요, 슬퍼요, 화났어요 — feelings are where a language becomes truly yours. Say them with the tone, not just the words, and Koreans will feel that you mean it.",
  },
  ch14: {
    source: "Vol.1 ch.10",
    tip: "Close friends in dramas talk in 반말, so their lines can sound rude in real life. Borrow the phrase, then add -요 when you use it with people you’ve just met: 진짜? → 진짜요? (jin-jja-yo, “Really?”).",
    note: "K-pop and K-drama probably brought you here, and now you catch the words, not just the vibes.",
  },
  ch15: {
    source: "Vol.2 ch.6",
    tip: "During Seollal and Chuseok, many family-run restaurants and market stalls close for two or three days, while convenience stores and most cafés in big cities stay open. Plan your meals ahead and check the holiday hours (명절 영업시간) on Naver Map before you go out.",
    note: "새해 복 많이 받으세요, 추석 잘 보내세요 — holidays are when these phrases matter most. Say one to a Korean friend and watch their face light up.",
  },
  ch16: {
    source: "Vol.2 ch.7",
    tip: "Can’t drink or don’t want to? Say 술을 못 마셔요 (su-reul mot ma-syeo-yo, “I can’t drink”) early, and keep your glass slightly full, since an empty glass invites a refill. Pour for others anyway: the gesture matters more than the alcohol.",
    note: "Pour for others, receive with two hands, wait for the eldest. You now know the table manners that took me a lifetime to learn. Korean friendships are made at the table, and you’re ready for it.",
  },
};

export const kohamiImage = (chapterId: string) => `/kohami/${chapterId}.jpg`;
