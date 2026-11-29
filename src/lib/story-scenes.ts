// Scenes from the book "Shy Girl, Center Stage" shown on the learning chapters.
// Dialogue (Korean + English) is quoted from the book's chapters and their dialogue
// translation appendix (K-pop/10-manuscripts/chNN-*.md); scene images come from
// K-pop/20-images → public/story/<chapter>.jpg.

export const CAST: Record<string, { name: string; image?: string }> = {
  hyemi: { name: "Hye-mi", image: "/story/cast/hyemi.jpg" },
  mina: { name: "Mi-na", image: "/story/cast/mina.jpg" },
  jinhyuk: { name: "Jin-hyuk", image: "/story/cast/jinhyuk.jpg" },
  dad: { name: "Dad" },
  mom: { name: "Mom" },
  hyejun: { name: "Hye-jun" },
  sohee: { name: "Sohee" },
  yuna: { name: "Yu-na" },
  jung: { name: "Ms. Jung" },
  sign: { name: "A cheering sign" },
};

export interface StoryLine {
  who: keyof typeof CAST;
  ko: string;
  en: string;
}

export interface StoryScene {
  /** Book chapter the scene comes from. */
  bookChapter: number;
  bookTitle: string;
  /** What the picture shows. */
  caption: string;
  lines: StoryLine[];
  /** What to notice, tied to this learning chapter. */
  notice: string;
}

export const STORY_BOOK_HREF = "/books/shy-girl-1";
export const storyImage = (chapterId: string) => `/story/${chapterId}.jpg`;

export const STORY: Record<string, StoryScene> = {
  ch01: {
    bookChapter: 4,
    bookTitle: "Strawberries and a Letter",
    caption: "2 a.m. — Hye-mi writes the letter she can't say out loud",
    lines: [
      { who: "hyemi", ko: "안녕하세요, 선배. 저 1학년 3반 한혜미예요.", en: "Hello, sunbae. I'm Han Hye-mi from Class 1-3." },
      { who: "hyemi", ko: "저는 말을 잘 못해서 편지로 써요. 선배를 좋아해요.", en: "I'm not good at talking, so I'm writing a letter. I like you, sunbae." },
    ],
    notice: "Every word here is built from the letters in this chapter. Try reading 편지 (pyeon-ji, letter) block by block: ㅍ+ㅕ+ㄴ, then ㅈ+ㅣ.",
  },
  ch02: {
    bookChapter: 1,
    bookTitle: "The Secret in the Greenhouse",
    caption: "Best friends in Greenhouse No. 3",
    lines: [
      { who: "mina", ko: "하우스 안이 25도거든요, 한혜미 씨.", en: "It's 25 degrees in this greenhouse, Miss Han Hye-mi." },
      { who: "hyemi", ko: "다들 이 정도는 하거든. 유튜브 보면 나보다 잘하는 사람이 진짜 많아.", en: "Everyone can do this much. If you look on YouTube, there are so many people better than me." },
    ],
    notice: "Same ending, two levels: Mi-na jokes with polite -거든요, Hye-mi answers with casual -거든. Adding 요 is what makes it polite.",
  },
  ch03: {
    bookChapter: 12,
    bookTitle: "Seoul, Practice Room B2",
    caption: "First day at the trainee dorm",
    lines: [
      { who: "sohee", ko: "반가워, 혜미야. 나는 문소희. 연습생 숙소 담당 매니저야. 앞으로 언니라고 불러.", en: "Nice to meet you, Hye-mi. I'm Moon So-hee, the manager in charge of the trainee dorm. Call me unnie from now on." },
      { who: "hyemi", ko: "아, 안녕하세요! 한혜미입니다! 잘 부탁드립니다!", en: "H-hello! I'm Han Hye-mi! I look forward to working with you!" },
    ],
    notice: "잘 부탁드립니다 is the phrase Koreans add when meeting someone they'll work or live with. Hye-mi pairs it with a deep bow.",
  },
  ch04: {
    bookChapter: 2,
    bookTitle: "The Senior on the Bus",
    caption: "First day of high school: self-introductions",
    lines: [
      { who: "hyemi", ko: "아, 안녕하세요. 저는… 한혜미입니다. 솔밭리에서 왔고요… 어… 딸기…", en: "H-hello. I'm… Han Hye-mi. I'm from Solbat-ri… um… strawberries…" },
      { who: "mina", ko: "안녕하세요! 저는 최미나고요, 혜미 절친이고요, 꿈은 메이크업 아티스트입니다!", en: "Hello! I'm Choi Mi-na, I'm Hye-mi's best friend, and my dream is to be a makeup artist!" },
    ],
    notice: "Two introductions with the same pattern: 저는 [name]입니다 and [place]에서 왔어요. Mi-na links her facts with -고요 (\"and…\").",
  },
  ch05: {
    bookChapter: 7,
    bookTitle: "The Switched Track",
    caption: "Family dinner, the night Hye-mi tells them about the festival",
    lines: [
      { who: "dad", ko: "…몇 시냐?", en: "…What time?" },
      { who: "hyemi", ko: "금요일… 오후 2시요.", en: "Friday… 2 p.m." },
    ],
    notice: "몇 시 asks for the hour, and the answer uses native Korean numbers: 두 시 (2 o'clock). 오후 means p.m.",
  },
  ch06: {
    bookChapter: 2,
    bookTitle: "The Senior on the Bus",
    caption: "Running for the 7:20 bus",
    lines: [
      { who: "mina", ko: "혜미야! 빨리! 버스 온다!", en: "Hye-mi! Hurry! The bus is coming!" },
      { who: "mina", ko: "너 때문에 버스 놓칠 뻔했잖아!", en: "I almost missed the bus because of you!" },
      { who: "hyemi", ko: "미안, 미안. 머리핀 하느라고…", en: "Sorry, sorry. I was putting on my hairpin…" },
    ],
    notice: "버스(를) 타다 is \"take the bus\"; 버스를 놓치다 is \"miss the bus\". -(으)ㄹ 뻔했다 means \"almost did\".",
  },
  ch07: {
    bookChapter: 12,
    bookTitle: "Seoul, Practice Room B2",
    caption: "A video call home from the dorm",
    lines: [
      { who: "mom", ko: "혜미야! 얼굴 좀 보자. 왜 이렇게 핼쑥해졌어? 밥은 먹어?", en: "Hye-mi! Let me see your face. Why do you look so thin and pale? Are you eating?" },
      { who: "hyemi", ko: "먹어요, 엄마. 많이 먹어요.", en: "I'm eating, Mom. Lots." },
    ],
    notice: "밥 (rice) also means \"a meal\". 밥 먹었어? (\"Have you eaten?\") is how Korean families say \"I care about you\".",
  },
  ch08: {
    bookChapter: 17,
    bookTitle: "First-Place Nominee",
    caption: "Jin-hyuk at PETALIA's fan signing",
    lines: [
      { who: "hyemi", ko: "선배가… 여긴 어떻게…", en: "How did you… get here?" },
      { who: "jinhyuk", ko: "앨범 샀지. 응모해서. 서른 장.", en: "I bought albums. And entered the lottery. Thirty." },
      { who: "hyemi", ko: "서른 장이요?!", en: "Thirty?!" },
    ],
    notice: "장 is the counter for flat things (albums, tickets, photos). Counters take native numbers: 한 장, 두 장… 서른 장.",
  },
  ch09: {
    bookChapter: 2,
    bookTitle: "The Senior on the Bus",
    caption: "Jin-hyuk's welcome speech at the entrance ceremony",
    lines: [
      { who: "jung", ko: "반가워요, 여러분. 저는 여러분의 담임이자 음악 선생님인 정미정이에요. 1년 동안 잘 지내 봐요.", en: "Nice to meet you, everyone. I'm Jung Mi-jung, your homeroom teacher and music teacher. Let's have a good year together." },
      { who: "jinhyuk", ko: "선배로서 드릴 말씀은 하나밖에 없습니다. 3년은 생각보다 짧습니다. 하고 싶은 게 있으면, 미루지 마세요.", en: "As your senior, I have only one thing to say. Three years is shorter than you think. If there's something you want to do, don't put it off." },
    ],
    notice: "On stage, Jin-hyuk uses the formal -ㅂ니다 style and the humble 드릴 말씀 (\"words I'd offer\"). That's the register for speeches and meetings.",
  },
  ch10: {
    bookChapter: 15,
    bookTitle: "The Debut Team",
    caption: "The video call where Hye-mi learns the truth",
    lines: [
      { who: "hyejun", ko: "할머니 병원에 계시잖아. 누나 몰라?", en: "Grandma's in the hospital. Don't you know, noona?" },
      { who: "hyemi", ko: "…병원이요? 엄마. 병원이 무슨 말이에요?", en: "…Hospital? Mom. What does he mean, hospital?" },
    ],
    notice: "병원 is hospital (and clinic). Notice 계시다, the honorific of 있다: even a ten-year-old uses it for Grandma.",
  },
  ch11: {
    bookChapter: 14,
    bookTitle: "The Breakup",
    caption: "The Saturday phone call",
    lines: [
      { who: "hyemi", ko: "미나야! 나 지금 막—", en: "Mi-na! I was just about to—" },
      { who: "mina", ko: "너 내 생일 까먹었지.", en: "You forgot my birthday." },
    ],
    notice: "Between close friends: names + 야, no 요 at all, and 까먹다, the casual word for \"forget\".",
  },
  ch12: {
    bookChapter: 12,
    bookTitle: "Seoul, Practice Room B2",
    caption: "Meeting the trainees in Practice Room B2",
    lines: [
      { who: "hyemi", ko: "아, 안녕하세요, 선배님. 한혜미입니다.", en: "Oh, hello, sunbae. I'm Han Hye-mi." },
      { who: "yuna", ko: "선배님은 됐어. 나 너보다 한 살 많아. 언니라고 해.", en: "Forget \"sunbae.\" I'm one year older than you. Call me unnie." },
    ],
    notice: "What you call someone sets the relationship. 선배님 keeps distance; 언니 (a girl's older sister or friend) makes it personal.",
  },
  ch13: {
    bookChapter: 1,
    bookTitle: "The Secret in the Greenhouse",
    caption: "Mi-na catches Hye-mi singing",
    lines: [
      { who: "mina", ko: "한혜미! 너 지금 뭐 했어?!", en: "Han Hye-mi! What did you just do?!" },
      { who: "hyemi", ko: "미나야! 깜짝 놀랐잖아! 언제 왔어?", en: "Mi-na! You scared me! When did you get here?" },
      { who: "mina", ko: "봐 봐. 나 소름 돋은 거 보여? 너 고음 올라갈 때 진짜 소름 돋더라.", en: "Look. See my goosebumps? When you went up for that high note, I seriously got chills." },
    ],
    notice: "깜짝 놀랐잖아 (\"you startled me!\") and 소름 돋다 (\"to get goosebumps\") are everyday reactions you'll hear in every K-drama.",
  },
  ch14: {
    bookChapter: 9,
    bookTitle: "One Million Views",
    caption: "The morning after the festival fan-cam goes viral",
    lines: [
      { who: "mina", ko: "혜미야!!!!! 일어났어????? 유튜브 봐 지금 당장. 조회수 봐!!!!!!!!!!", en: "Hye-mi!!!!! Are you up????? Look at YouTube right now. Look at the view count!!!!!!!!!!" },
      { who: "mom", ko: "이게 어떻게 된 거야? 어제 찍은 거잖아. 하루 만에 어떻게 이렇게 많이 봐?", en: "How did this happen? It was filmed yesterday. How can so many people watch it in one day?" },
      { who: "hyejun", ko: "우리 누나 유명해졌다!", en: "My sister got famous!" },
    ],
    notice: "Fan words from this scene: 직캠 (fan-cam), 조회수 (view count), 댓글 (comments). The book's K-Culture Note explains them all.",
  },
  ch15: {
    bookChapter: 15,
    bookTitle: "The Debut Team",
    caption: "수능 morning at the test-center gate",
    lines: [
      { who: "sign", ko: "솔빛고 선배님들 수능 대박!!!", en: "Solbit High seniors — ace the 수능!!!" },
      { who: "mina", ko: "전달 완료 🍓 네가 말한 대로 편지 없이 딸기만 줬어.", en: "Delivered 🍓 Like you said, I gave him only strawberries, no letter." },
    ],
    notice: "On 수능 (college entrance exam) day, juniors line up at the gates with signs and hot tea. 대박 here means \"good luck, do amazing!\"",
  },
  ch16: {
    bookChapter: 4,
    bookTitle: "Strawberries and a Letter",
    caption: "The confession on the playground bench",
    lines: [
      { who: "jinhyuk", ko: "딸기는 고마워. 잘 먹을게.", en: "Thank you for the strawberries. I'll enjoy them." },
    ],
    notice: "Jin-hyuk takes the box with both hands, the polite way to receive anything. 잘 먹을게 is the casual 잘 먹겠습니다, said before eating food someone gave you.",
  },
};
