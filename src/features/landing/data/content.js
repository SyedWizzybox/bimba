export const services = [
  {
    slug: "sound-therapy",
    type: "SOUND",
    title: "Sound Therapy",
    description:
      "Immerse yourself in the soothing vibrations of Himalayan singing bowls, chimes and therapeutic instruments, creating a deeply relaxing experience that calms the mind and restores inner balance.",
    duration: "45 min",
    price: "2000",
  },
  {
    slug: "numerology",
    type: "NUMEROLOGY",
    title: "Numerology",
    description:
      "Discover the significance of your birth numbers through a personalized numerology reading covering your life path, destiny, soul urge and personal year, offering insights into your journey.",
    duration: "60 min",
    price: "1001",
  },
{
    slug: "chakra-healing",
    type: "ENERGY",
    title: "Chakra Healing",
    description:
      "A personalized energy-balancing session using chakra-focused techniques and healing bowls to encourage energetic harmony, emotional release and a deeper connection with yourself.",
    duration: "60 min",
    price: "1000",
  },
  {
    slug: "manifestation",
    type: "MANIFESTATION",
    title: "Manifestation",
    description:
      "Learn to align your intentions, thoughts and actions through guided visualization, affirmations and manifestation practices that help you create clarity around your personal goals.",
    duration: "60 min",
    price: "1000",
  },
  
  {
  slug: "guided-meditation",
  type: "MEDITATION",
  title: "Guided Meditation",
  description:
    "Reconnect with your inner calm through guided breathing, visualization and mindfulness practices designed to quiet the mind, release everyday stress and cultivate clarity, relaxation and emotional balance.",
  duration: "60 min",
  price: "1000",
},
{
    slug: "past-life-regression-therapy",
    type: "HYPNOTHERAPY",
    title: "Past Life Regression Therapy",
    description:
      "A guided regression experience using relaxation and visualization techniques to explore symbolic memories, uncover emotional patterns and gain deeper personal insights.",
    duration: "60 min",
    price: "5000",
  },
  {
    slug: "dance-therapy",
    type: "MOVEMENT",
    title: "Dance Therapy",
    description:
      "Release emotions and reconnect with your body through expressive movement, rhythm and guided dance practices that encourage creativity, emotional expression and joyful self-discovery.",
    duration: "On request",
  },
  {
    slug: "switch-words",
  type: "MANIFESTATION",
  title: "Switch Words",
  description:
    "Discover the power of focused words and affirmations designed to shift your mindset, strengthen positive intentions and support personal transformation through simple daily practices.",
  duration: "On request",
},
{
    slug: "switch-codes",
    type: "ENERGY",
    title: "Switch Codes",
    description:
      "Experience a guided energy and mindset practice using specific numerical sequences and focused intentions to encourage positive thinking, personal transformation and renewed clarity.",
    duration: "On request",
},
{
    slug: "genz-solace",
    type: "WELLNESS",
    title: "GenZ Solace",
    description:
      "A supportive wellness experience designed for the younger generation, combining mindfulness, emotional awareness and guided relaxation to navigate everyday stress and reconnect with inner confidence.",
    duration: "On request",
},
{
    slug: "sigil",
    type: "SOUND",
    title: "Sigil",
    description:
      "Explore the power of sacred symbols and personal intention through a guided sigil practice designed to support clarity, self-discovery and focused manifestation.",
    duration: "On request",
},
{
    slug: "colours",
    type: "CHROMOTHERAPY",
    title: "Colours",
    description:
      "Explore the emotional and symbolic power of colours through guided colour-based activities designed to encourage self-expression, creativity, emotional awareness and inner harmony.",
    duration: "On request",
},
{
    slug: "sound-healing-therapy",
    type: "SOUND",
    title: "Sound Healing Therapy",
    description:
      "Explore the emotional and symbolic power of colours through guided colour-based activities designed to encourage self-expression, creativity, emotional awareness and inner harmony.",
    duration: "On request",
},
{
    slug: "energy-healing",
    type: "ENERGY",
    title: "Energy Healing",
    description:
      "Explore the emotional and symbolic power of colours through guided colour-based activities designed to encourage self-expression, creativity, emotional awareness and inner harmony.",
    duration: "On request",
},
];

export const benefits = [
  [
    "Deep relaxation",
    "Slower brainwave states help the body move out of fight-or-flight.",
  ],
  [
    "Better sleep",
    "Many clients report falling asleep more easily after regular sessions.",
  ],
  [
    "Release of stress",
    "Vibration gently loosens tension held in the body and breath.",
  ],
  [
    "Emotional clarity",
    "Space to notice, feel and let go of what has been weighing on you.",
  ],
  [
    "Self-understanding",
    "Numerology offers a mirror for your strengths, cycles and purpose.",
  ],
  [
    "Aligned decisions",
    "Plan launches, moves and new chapters in tune with your personal year.",
  ],
];
export const reasons = [
  "Certified practitioner|Trained in sound therapy and numerology — [add certifications].",
  "Sound + numbers, together|Your birth numbers guide which tones and chakras we work with.",
  "Truly personal sessions|A short intake call before every first session, so nothing is generic.",
  "Authentic instruments|Hand-hammered Himalayan bowls, crystal bowls, gongs and chimes.",
  "Studio or online|Visit the sanctuary or join from home — readings work across time zones.",
  "Care after the session|A written summary, simple home practices and a follow-up check-in.",
].map((x) => x.split("|"));
export const packages = [
  {
    title: "Numerology",
    price: "1001",
    duration: "30 minutes",
    features: [
      "complete Reading 1-1 session with pdf",
    ],
  },
  {
    title: "Sound Therapy",
    price: "2000",
    duration: "45 min",
    features: [
      "1-1 with consultation and counselling.",
      "Home 3000 Rs with consultation and counselling"
    ],
    featured: true,
  },
  {
    title: "Group Sound Bath",
    price: "3000",
    duration: "60 min",
    features: [
      "\u20B9 7500 for group of 5(\u20B9 1500 per head)",
      "\u20B9 10000 for group of 10(\u20B9 1000 per head)",
      "\u20B9 15000 for group of 10(\u20B9 750 per head)",
    ],
  },
    {
    title: "Past Life Regression",
    price: "5000",
    duration: "60 minutes",
    features: [
      "1-1 session along with consultation with recordings",
    ],
  },
  {
    title: "Chakra healing",
    price: "1000",
    duration: "60 minutes",
    features: [
      "1-1 session along with consultation",
    ],
  },
  {
    title: "Guided Meditation",
    price: "1000",
    duration: "60 minutes",
    features: [
      "1-1 session along with consultation",
    ],
  },
  {
  title: "Manifestation",
  price: "1000",
  duration: "60 minutes",
  features: [
    "1-1 session along with consultation",
  ],
},
];

export const events = [
  {
    day: "[DD]",
    month: "[MON]",
    title: "Full Moon Sound Bath",
    meta: "Group · 75 min · [Venue]",
    status: "[X] spots left",
  },
  {
    day: "[DD]",
    month: "[MON]",
    title: "Gong & Breath for Sleep",
    meta: "Group · 60 min · Online",
    status: "Open",
  },
  {
    day: "[DD]",
    month: "[MON]",
    title: "Numerology for Your New Year",
    meta: "Workshop · 2 hrs · [Venue]",
    status: "Early-bird",
  },
];
export const faqs = [
  {
    category: "Numerology",
    questions: [
      [
        "What is numerology?",
        "Numerology is a belief-based system that interprets the symbolic significance of numbers associated with your birth date and name.",
      ],
      [
        "How can numerology help me?",
        "It can offer a framework for self-reflection, understanding personal strengths, challenges and life goals.",
      ],
      [
        "What details are required for a numerology consultation?",
        "Full name as per official documents, date of birth and contact number.",
      ],
      [
        "Can numerology suggest a name correction?",
        "Yes. Numerologists may suggest alternative spellings based on particular numerology systems.",
      ],
      [
        "Can numerology predict my future?",
        "Numerology is not a scientifically validated prediction method. It is generally used for personal reflection and guidance.",
      ],
      [
        "Can numerology help with career, relationships and finances?",
        "It can provide symbolic insights to help you reflect on your choices and priorities.",
      ],
    ],
  },
  {
    category: "Sound Healing Therapy",
    questions: [
      [
        "What is sound healing?",
        "Sound healing is a relaxation practice that uses vibrations, tones and rhythmic sounds to create a calming environment.",
      ],
      [
        "Which instruments are used at BIMBA?",
        "• Tibetan Singing Bowls\n• Guardian Bells\n• Tingsha Cymbals\n• Ghungroo\n• Kalimba\n• Other therapeutic sound instruments",
      ],
      [
        "What are the benefits of sound therapy?",
        "It may support relaxation, stress management, mindfulness and emotional well-being.",
      ],
      [
        "Can sound healing help with anxiety and sleep difficulties?",
        "Some people find sound sessions relaxing. However, it is not a replacement for professional mental healthcare or medical treatment.",
      ],
      [
        "How long does a session last?",
        "Usually 30–60 minutes, depending on the session.",
      ],
      ["Do I need any prior experience?", "No. Beginners are welcome."],
    ],
  },
  {
    category: "Past Life Regression (PLR)",
    questions: [
      [
        "What is Past Life Regression?",
        "PLR is a guided relaxation and imagery practice in which participants explore experiences or narratives that may feel connected to previous lives.",
      ],
      [
        "Why do people choose PLR?",
        "Some people explore it for self-reflection, emotional exploration and personal meaning.",
      ],
      [
        "Is past life regression scientifically proven?",
        "No. Memories or experiences during regression cannot be verified as actual past-life memories.",
      ],
      [
        "Will I be hypnotised or unconscious?",
        "Sessions may involve relaxation or hypnotic techniques. You remain able to communicate, and the process should be voluntary.",
      ],
      [
        "Can everyone undergo PLR?",
        "Suitability should be assessed individually. People with significant psychological distress should consult a qualified mental health professional before considering it.",
      ],
      [
        "How many sessions are required?",
        "It depends on the individual's goals and experience.",
      ],
    ],
  },
  {
    category: "Manifestation",
    questions: [
      [
        "What is manifestation?",
        "Manifestation is a practice of focusing on personal goals through intention, positive thinking, visualization and purposeful action.",
      ],
      [
        "Does manifestation really work?",
        "Goal setting, visualization and consistent action can support motivation. There is no scientific evidence that thoughts alone attract external events.",
      ],
      [
        "What are manifestation techniques?",
        "• 369 Method\n• Scripting\n• Vision Board\n• Gratitude Practice\n• Affirmations\n• Guided Visualization\n• Switchwords",
      ],
      [
        "Can I manifest money, love and career success?",
        "You can use manifestation practices to clarify your goals and encourage positive, practical steps towards them.",
      ],
      [
        "How long does manifestation take?",
        "There is no fixed timeline. Results depend on circumstances, opportunities and actions.",
      ],
      [
        "Can I learn manifestation as a beginner?",
        "Absolutely! Beginners are welcome.",
      ],
    ],
  },
  {
    category: "Guided Meditation",
    questions: [
      [
        "What is guided meditation?",
        "It is a meditation practice led by a facilitator or recorded voice to help you focus your attention and relax.",
      ],
      [
        "What are the benefits?",
        "It may help develop mindfulness, relaxation, emotional awareness and stress management.",
      ],
      [
        "Do I need to know meditation before joining?",
        "No. Beginners can easily participate.",
      ],
      [
        "How long should I meditate?",
        "Beginners can start with 5–10 minutes and gradually increase the duration.",
      ],
      [
        "Can guided meditation improve sleep?",
        "Relaxation meditation may help some people unwind before bedtime.",
      ],
      [
        "Can I practise meditation at home?",
        "Yes. Regular practice in a comfortable and quiet environment can be helpful.",
      ],
    ],
  },
  {
    category: "Chakra Healing",
    questions: [
      [
        "What are chakras?",
        "Chakras are energy centres described in certain Indian spiritual traditions.",
      ],
      [
        "How many main chakras are there?",
        "Seven commonly described main chakras:\n• Root Chakra – Muladhara\n• Sacral Chakra – Swadhisthana\n• Solar Plexus Chakra – Manipura\n• Heart Chakra – Anahata\n• Throat Chakra – Vishuddha\n• Third Eye Chakra – Ajna\n• Crown Chakra – Sahasrara",
      ],
      [
        "What is chakra balancing?",
        "It refers to spiritual and relaxation practices intended to create a sense of energetic balance and harmony.",
      ],
      [
        "How is chakra healing performed at BIMBA?",
        "Through guided meditation, sound therapy, visualization, affirmations and energy-focused relaxation practices.",
      ],
      [
        "Can chakra healing cure physical diseases?",
        "No. Chakra healing is a complementary wellness practice and is not a medically established treatment for physical or mental illnesses.",
      ],
      [
        "How often should I take chakra healing sessions?",
        "Frequency depends on personal preference and the type of wellness practice.",
      ],
    ],
  },
  {
    category: "General FAQs – BIMBA Holistic Healing Centre",
    questions: [
      [
        "Do I need to book an appointment?",
        "Yes. Prior appointments are recommended for online and offline consultations.",
      ],
      [
        "Are online consultations available?",
        "Yes, subject to service availability.",
      ],
      [
        "Are these services suitable for beginners?",
        "Yes. Most sessions are beginner-friendly.",
      ],
      [
        "Can I combine different healing services?",
        "Yes. We can discuss suitable combinations based on your goals and preferences.",
      ],
      [
        "Are the sessions confidential?",
        "Yes. Client privacy and respectful communication are important to us.",
      ],
      [
        "How do I book a session?",
        "Contact us directly through WhatsApp or phone.",
      ],
    ],
  },
];
