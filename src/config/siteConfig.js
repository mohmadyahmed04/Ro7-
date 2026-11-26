/**
 * NOI, OGGI E DOMANI — Central Configuration File
 * ==================================================
 * All dates, texts, image paths, audio settings, and invitation details
 * are managed here for effortless customization.
 *
 * NOTE ON PRIVACY:
 * This web experience contains personal photographs and intimate writings.
 * A `<meta name="robots" content="noindex, nofollow">` is included to block
 * search engine crawlers. However, if this site is deployed to a public URL
 * (e.g. GitHub Pages or Vercel), anyone with the direct link can view it unless
 * password protection, HTTP Basic Auth, or secret query token is added.
 */

export const siteConfig = {
  // Project Metadata
  meta: {
    title: "Noi, oggi e domani",
    subtitle: "A cinematic love letter",
    language: "ar",
    author: "Mohamed",
  },

  // Audio Configuration
  audio: {
    // Primary audio files located in /public/music/
    mp3Src: "./music/love-theme.mp3",
    oggSrc: "./music/love-theme.ogg",
    initialVolume: 0.75,
    fadeInDurationSeconds: 3,
    title: "Chopin — Nocturne Op. 9 No. 2",
    useSynthFallbackIfAudioFails: true,
  },

  // Media Assets
  // Stored locally in /images/ and /public/images/
  images: {
    journey: "./images/our-journey.jpg", // Hand holding inside car
    memory: "./images/our-memory.jpg",   // Couple together in city
  },

  // Scene 1: The Beginning
  scene1: {
    italianQuote: "Ti sceglierei ancora.",
    arabicQuote: "ولو عاد بي العمر، لاخترتكِ من جديد.",
    buttonItalian: "Per te, amore mio.",
    buttonArabic: "من أجلكِ، يا حبيبتي.",
  },

  // Scene 2: Our Journey
  scene2: {
    arabicPhrases: [
      "لم تكن الرحلة دائمًا سهلة…",
      "ولكن في كل خطوة أخطوها، كنتِ بجانبي.",
      "ولم يكن أجمل ما في الطريق هو الوصول…",
      "بل أنكِ كنتِ معي.",
    ],
    closingItalian: "Le cose belle richiedono tempo.",
    closingArabic: "الأشياء الجميلة تحتاج إلى وقت.",
    continueLabel: "تابعي الرحلة",
  },

  // Scene 3: My Favorite Person
  scene3: {
    italianHeader: "La mia persona preferita.",
    arabicHeader: "شخصي المفضل.",
    arabicLines: [
      "رأيتِ منّي ما لم يره أحد، وعرفتِ كل جوانبي، ومع ذلك ظللتِ بجانبي.",
      "وأنا، في كل يوم أعرفكِ فيه أكثر، أجد سببًا جديدًا لاختياركِ.",
    ],
    polaroidHint: "المسي الصورة بلطف…",
    polaroidHiddenNote: "هذه ليست مجرد صورة، بل لحظة من العمر أتمنى أن يتكرر معناها طوال العمر.",
    continueLabel: "إلى ما في قلبي",
  },

  // Scene 4: A Letter From My Heart
  scene4: {
    italianHeader: "Una lettera dal mio cuore.",
    arabicHeader: "رسالة من قلبي.",
    sealInstruction: "المسي الختم لفتح الرسالة",
    paragraphs: [
      "وُلدت في مثل هذا اليوم مَن رُزقتُ حُبَّها، وسعى إليها قلبي، فكانت في كل خطوة أخطوها صاحبةً لي وسندًا.",
      "رأت منّي كل جوانبي، فأحببتُ طبيعتها التي غازلتني، وروحها التي صدقتني، حتى وجدتني أختارها يومًا بعد يوم، وكأن حُبّي لها عهدٌ أُجدّده كل صباح.",
      "اليوم صاحبان، وغدًا زوجان وشريكان، وفي كل العمر رفيقان، بإذن الله.",
      "جمع الله بيننا على خير، يا جزءًا منّي، ويا مَن أحببتُ أن أقاسمها ما تبقّى من عُمري.",
      "كل عام وأنتِ اختياري، وكل عام وأنا أختاركِ.",
    ],
    signatureItalian: "Con tutto il mio cuore.",
    signatureArabic: "بكل ما في قلبي.",
    continueLabel: "الفصل القادم",
  },

  // Scene 5: Chapter 22
  scene5: {
    age: 22,
    italianChapter: "Capitolo XXII",
    arabicChapter: "الفصل الثاني والعشرون.",
    arabicBlessing: "اثنان وعشرون عامًا من وجودكِ في هذا العالم، وأتمنى أن أكون رفيقكِ في كل الأعوام القادمة.",
    arabicWishes: "كل عام وأنتِ بخير، يا حبيبتي.",
    continueLabel: "لكن هناك سرٌ آخر…",
  },

  // Scene 6: The Second Birthday & The Special Invitation
  scene6: {
    buildupLines: [
      "بس استني…",
      "إحنا لسه مخلصناش.",
      "لأن اليوم اللي جيتي فيه الدنيا حاجة…",
      "واليوم اللي الدولة اعترفت بيكي فيه حاجة تانية.",
      "ولأن قلبي اعترف بيكي قبل الدولة، قررت أحتفل بيكي في اليومين.",
    ],
    invitation: {
      italianBadge: "UN APPUNTAMENTO SPECIALE",
      arabicTitle: "دعوة رسمية لموعد غير رسمي مع حبيبكِ.",
      dateLabel: "التاريخ",
      dateValueFormatted: "الأربعاء، 2 ديسمبر 2026",
      dateIso: "2026-12-02",
      dateItalian: "02.12.2026",
      occasionLabel: "المناسبة",
      occasionValue: "الاحتفال باليوم الذي اعترفت بكِ الدولة رسميًا.",
      ageLabel: "العمر",
      ageValue: "22 عامًا.",
      locationLabel: "المكان",
      locationValue: "مفاجأة.",
      timeLabel: "الساعة",
      timeValue: "تُحدَّد بيننا.",
      dressCodeLabel: "Dress code",
      dressCodeValue: "كوني أنتِ، كما أحببتكِ دائمًا.",
      handwrittenNote: "الحضور مطلوب من صاحبة القلب، وصاحبة العمر بإذن الله.",
      acceptButton: "أقبل الدعوة ♡",
      detailsButton: "محتاجة أعرف التفاصيل الأول",
      detailsModalContent: {
        title: "تفاصيل الموعد الخاص",
        text: "كل التفاصيل تحت أمركِ… المكان اخترته بعناية ليكون هادئًا وجميلًا يليق بضحكتكِ، والميعاد سنختاره معًا في الوقت الذي يريحكِ تمامًا. والشرط الوحيد ألا تشغلي بالكِ بأي شيء سوى أن تكوني حاضرة بقلبكِ وابتسامتكِ.",
        confirmPrompt: "جاهزة لقبول الموعد الآن؟",
      },
    },
  },

  // Scene 7: The Future
  scene7: {
    targetEventDateIso: "2026-12-02T00:00:00+02:00", // Cairo Timezone (UTC+2)
    timezone: "Africa/Cairo",
    italianHeader: "Il nostro futuro.",
    arabicHeader: "مستقبلنا.",
    arabicReflection: "اليوم موعد، وغدًا بإذن الله بيتٌ واحد، واسمٌ يجمعنا، وعمرٌ نقضيه معًا.",
    closingItalian: "Oggi, domani, sempre.",
    closingArabic: "اليوم، وغدًا، ودائمًا.",
    closingDedication: "إلى زوجتي المستقبلية، بإذن الله.",
    calendar: {
      buttonText: "أضيفي الموعد إلى تقويمكِ",
      eventTitle: "موعدنا الخاص — Noi, oggi e domani",
      eventDescription: "دعوة رسمية لموعد غير رسمي للاحتفال باليوم الذي اعترفت بكِ فيه الدولة رسميًا. الحضور مطلوب من صاحبة القلب وصاحبة العمر بإذن الله.",
      eventLocation: "مكان مميز يليق بضحكتكِ",
    },
    replayButton: "إعادة مشاهدة الفيلم من البداية",
  },
};
