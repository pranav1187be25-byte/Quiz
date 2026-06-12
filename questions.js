// Extracted from IKS_Practice_Questions.pdf.
// The PDF includes explanations only where the source explicitly provides a note.
const QUIZ_QUESTIONS = Object.freeze([
  {
    "id": 1,
    "category": "Foundations, Epics, and Literature",
    "question": "India has been a land of great cultures since ancient times including…....",
    "options": [
      "Hinduism",
      "Jainism",
      "Buddhism",
      "All of these"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 2,
    "category": "Foundations, Epics, and Literature",
    "question": "Bharatiya Knowledge System has been evident from the era of Harappan Civilization which was started from…............................",
    "options": [
      "2600-1900 BCE",
      "3600-900 BCE",
      "6600-2900 BCE",
      "5600-3900 BCE"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 3,
    "category": "Foundations, Epics, and Literature",
    "question": "Mohenjodaro in Sind province is now located in…............",
    "options": [
      "Bhutan",
      "Sri Lanka",
      "India",
      "Pakistan"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 4,
    "category": "Foundations, Epics, and Literature",
    "question": "What is Pyrotechnology?",
    "options": [
      "Crafts created using fire",
      "Crafts created without use of fire",
      "Crafts created using water and soil",
      "None of these"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 5,
    "category": "Foundations, Epics, and Literature",
    "question": "What is the time period of colonial period in India?",
    "options": [
      "From 1500 CE - 1747 CE",
      "From 1700 CE - 1947 CE",
      "From 1600 CE - 1847 CE",
      "None of these"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 6,
    "category": "Foundations, Epics, and Literature",
    "question": "India has been a land of great cultures since ancient times including…....",
    "options": [
      "Hinduism",
      "Jainism",
      "Buddhism",
      "All of these"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 7,
    "category": "Foundations, Epics, and Literature",
    "question": "……………………….. is the ultimate goal of human life, representing liberation from the cycle of birth and death.",
    "options": [
      "Dharma",
      "Artha",
      "Kama",
      "Moksha"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 8,
    "category": "Foundations, Epics, and Literature",
    "question": "Shakuntala is dramatic literature written by…......................",
    "options": [
      "Surdasa",
      "Kalidasa",
      "Tulsidasa",
      "Narottamdasa"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 9,
    "category": "Foundations, Epics, and Literature",
    "question": "Ajanta and Ellora caves contain some of the finest examples of classical Indian painting, depicting scenes from the life of……………………………..",
    "options": [
      "Hinduism",
      "Buddhism",
      "Both Hinduism and Buddhism",
      "None of these"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 10,
    "category": "Foundations, Epics, and Literature",
    "question": "What is the time period of vedic period in India?",
    "options": [
      "From 2500 BCE - 1500 BCE",
      "From 1500 BCE - 500 BCE",
      "From 500 BCE - 500 CE",
      "None of these"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 11,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "The illusionary nature of the world is also known as…........",
    "options": [
      "Karma",
      "Maya",
      "Atman",
      "Moksha"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 12,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "The entire body of knowledge is divided into ….... sets in Mundakupanishad.",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 13,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Ashtadhyayi is a grammar book written by…........",
    "options": [
      "Aryabhatta",
      "Brahmgupta",
      "Panini",
      "None of these"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 14,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Sage Gautam is famous for his contribution about the scripture related to…................",
    "options": [
      "Vaisheshika",
      "Samkhya",
      "Nyaya",
      "None of these"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 15,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Who is known as the father of Vedanta?",
    "options": [
      "Gautam",
      "Kanad",
      "Jamini",
      "Veda Vyas"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 16,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Philosophical study of being, existence, and reality is known as….....................",
    "options": [
      "Phenology",
      "Oncology",
      "Ontology",
      "None of these"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 17,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "In traditional knowledge of India, water and fire are known as…………………….and ………………….., respectively.",
    "options": [
      "Ap and Tejas",
      "Tejas and Ap",
      "Vayu and Prithvi",
      "Prithvi and Vayu"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 18,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Mimamsa means….......",
    "options": [
      "Physical exploration",
      "Direct observation",
      "Critical investigation",
      "None of these"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 19,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Sage Patanjali has given the concept of….........................",
    "options": [
      "Nyaya",
      "Yoga",
      "Vaisheshika",
      "None of these"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 20,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Apara Vidhya means…......",
    "options": [
      "Higher knowledge",
      "Secret knowledge",
      "The lower knowledge",
      "None of these"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 21,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Which one is famous for foundational principles governing health, disease, diagnosis, and treatment.",
    "options": [
      "Dhanurveda",
      "Ayurveda",
      "Gandharvaveda",
      "Shilpaveda"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 22,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "What was the time period of Gupta script?",
    "options": [
      "From 4th to 6th century CE",
      "From 1st to 3rd century CE",
      "From 7th to 9th century CE",
      "None of these"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 23,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Isa is a type of …........",
    "options": [
      "Upanishads",
      "Vedas",
      "Samhitas",
      "Aranyakas"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 24,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "How many Parvas are in Mahabharata?",
    "options": [
      "18",
      "28",
      "38",
      "48"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 25,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Which ancient and sacred scriptures are known as the foundation of Hinduism?",
    "options": [
      "Vedas",
      "Bhagvad Gita",
      "Ramayana",
      "Mahabharata"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 26,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "In Hinduism, Yajna (Sacrifice) means",
    "options": [
      "Accumulation of personal material wealth",
      "Performing rituals and sacrifices to appease the gods and maintain cosmic order",
      "Relinquishing all social and civic duties",
      "None of these"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 27,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "What are Agamas and Tantras?",
    "options": [
      "Treatises purely on ancient economics",
      "Textbooks containing ancient geometry formulas",
      "Base of various religious and spiritual practices",
      "Military strategic handbooks"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 28,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Music is originated from….........",
    "options": [
      "Rk veda",
      "Yajur Veda",
      "Sama veda",
      "Atharva Veda"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 29,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "The Vedas are the oldest and most authoritative scriptures of Hinduism. They consist of ….... main collections.",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 30,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Devanagari Script was developed in…......century.",
    "options": [
      "3rd century CE",
      "5th century CE",
      "7th century CE",
      "10th century CE"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 31,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Which one refers to a concise and aphoristic style of writing used in ancient Indian literature, particularly within the realms of philosophy, spirituality, law, and grammar?",
    "options": [
      "Puranas",
      "Vedas",
      "Aranyakas",
      "Sutras"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 32,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "In which ancient scripture, social customs, ethics of human behaviour have been mentioned?",
    "options": [
      "Smritis",
      "Shrutis",
      "Upanishads",
      "Itihasa"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 33,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Tripitaka scripture is related to…..........",
    "options": [
      "Hinduism",
      "Jainism",
      "Buddhism",
      "Sikhism"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 34,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Which one comprises translations of the Buddha's teachings into Tibetan,",
    "options": [
      "Kangyur",
      "Tengyur",
      "Vedas",
      "Agamas"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 35,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Which one is the oldest veda?",
    "options": [
      "Rk veda",
      "Yajur veda",
      "Sama veda",
      "Atharva veda"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 36,
    "category": "Philosophy, Linguistics, and Scripture",
    "question": "Which one is the sacred scriptures of the Jainism.",
    "options": [
      "Tripitakas",
      "Agamas",
      "Puranas",
      "Vedas"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 37,
    "category": "Ancient Education and Universities",
    "question": "During ancient Indian education system, education was provided in residential schools, which is known as…………………….",
    "options": [
      "Pathashalas",
      "Madrasas",
      "Gurukulas",
      "Vidyalayas"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 38,
    "category": "Ancient Education and Universities",
    "question": "Breathing exercises are also known as…...............",
    "options": [
      "Pranayama",
      "Asana",
      "Dhyana",
      "Samadhi"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 39,
    "category": "Ancient Education and Universities",
    "question": "Which place was famous for pursuing meditation, contemplation, and philosophical inquiry under the guidance of a spiritual teacher (guru)?",
    "options": [
      "Viharas",
      "Chaityas",
      "Temples",
      "Ashramas"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 40,
    "category": "Ancient Education and Universities",
    "question": "Mahayana Sutras are the …..............scriptures.",
    "options": [
      "Jain",
      "Hindu",
      "Sikh",
      "Buddhist"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 41,
    "category": "Ancient Education and Universities",
    "question": "Which one is known as 5th veda in Hinduism?",
    "options": [
      "Ramayana",
      "Mahabharata",
      "Manusmriti",
      "Rigveda"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 42,
    "category": "Ancient Education and Universities",
    "question": "Charaka and Kautilya were the alumni of ……………………",
    "options": [
      "Takshashila",
      "Nalanda",
      "Vikramashila",
      "Vallabhi"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 43,
    "category": "Ancient Education and Universities",
    "question": "The golden period of Nalanda University was in between……………………………",
    "options": [
      "5th century CE and 12th century CE",
      "1st century BCE and 5th century CE",
      "12th century CE and 18th century CE",
      "None of these"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 44,
    "category": "Ancient Education and Universities",
    "question": "Vallabhi was a great center of learning which is located in the state of….................",
    "options": [
      "Bihar",
      "Gujarat",
      "Uttar Pradesh",
      "Rajasthan"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 45,
    "category": "Ancient Education and Universities",
    "question": "Ether is among….................",
    "options": [
      "Five elements",
      "Three humors",
      "Seven tissues",
      "None of these"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 46,
    "category": "Ancient Education and Universities",
    "question": "Total how many Nakshatras are mentioned in the ancient literatures?",
    "options": [
      "12",
      "24",
      "27",
      "28"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 47,
    "category": "Ancient Education and Universities",
    "question": "Vedanga-Jyotisha was composed in….......",
    "options": [
      "500 BCE",
      "800 BCE",
      "1200 BCE",
      "1500 BCE"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 48,
    "category": "Ancient Education and Universities",
    "question": "Yajnopavita is related to…......................",
    "options": [
      "Upnayana",
      "Vivaha",
      "Antyeshti",
      "Namakarana"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 49,
    "category": "Ancient Education and Universities",
    "question": "Arthashastra was written by…..........",
    "options": [
      "Megasthenes",
      "Kautilya",
      "Ashoka",
      "Chandragupta"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 50,
    "category": "Ancient Education and Universities",
    "question": "In which state, ancient Vikramshila University was located?",
    "options": [
      "West Bengal",
      "Odisha",
      "Jharkhand",
      "Bihar"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 51,
    "category": "Science, Astronomy, and Calendar Systems",
    "question": "What was the period of Aryabhata?",
    "options": [
      "300–350 CE",
      "476–550 CE",
      "600–680 CE",
      "750–820 CE"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 52,
    "category": "Science, Astronomy, and Calendar Systems",
    "question": "Siddhanta Shiromani is written by…........",
    "options": [
      "Aryabhata",
      "Brahmagupta",
      "Bhaskara",
      "Varahamihira"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 53,
    "category": "Science, Astronomy, and Calendar Systems",
    "question": "Who gave Heliocentric model of the solar system?",
    "options": [
      "Aryabhata",
      "Varahamihira",
      "Brahmagupta",
      "Bhaskara I"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 54,
    "category": "Science, Astronomy, and Calendar Systems",
    "question": "The Indian calendar often integrates….....,",
    "options": [
      "Only lunar elements",
      "Only solar elements",
      "Atomic elements",
      "Both lunar and solar elements"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 55,
    "category": "Science, Astronomy, and Calendar Systems",
    "question": "How many ritus are there as The Indian calendar?",
    "options": [
      "4",
      "6",
      "8",
      "12"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 56,
    "category": "Metallurgy and Mathematics",
    "question": "Which ancient Indian text describes mining and metallurgical techniques?",
    "options": [
      "Charaka Samhita",
      "Arthashastra",
      "Natya Shastra",
      "Rigveda"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 57,
    "category": "Metallurgy and Mathematics",
    "question": "What was the primary fuel used for smelting metals in ancient India?",
    "options": [
      "Coal",
      "Charcoal",
      "Firewood",
      "Kerosene"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 58,
    "category": "Metallurgy and Mathematics",
    "question": "Which metal was extensively used in ancient India for making idols using the lost-wax technique?",
    "options": [
      "Bronze",
      "Iron",
      "Aluminum",
      "Platinum"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 59,
    "category": "Metallurgy and Mathematics",
    "question": "What was the primary purpose of 'Kupya' in ancient Indian metallurgy?",
    "options": [
      "To refer to precious coins",
      "To serve as an alloy of zinc",
      "To denote standard tools",
      "None of these"
    ],
    "correct": 3,
    "explanation": "Kupya traditionally means base metals/forest produce"
  },
  {
    "id": 60,
    "category": "Metallurgy and Mathematics",
    "question": "Which of the following was NOT an alloy developed in ancient India?",
    "options": [
      "Brass",
      "Bronze",
      "Stainless steel",
      "Panchaloha"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 61,
    "category": "Metallurgy and Mathematics",
    "question": "The famous Iron Pillar of Delhi is made up of which material?",
    "options": [
      "Wrought Iron",
      "Cast Iron",
      "Pig Iron",
      "Steel"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 62,
    "category": "Metallurgy and Mathematics",
    "question": "Which ancient Indian metallurgist is known for advancements in iron smelting?",
    "options": [
      "Nagarjuna",
      "Vagbhata",
      "Susruta",
      "Patanjali"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 63,
    "category": "Metallurgy and Mathematics",
    "question": "Which of the following is a unique contribution of Indian Mathematics?",
    "options": [
      "Roman Numerals",
      "Geometry proofs by Euclid",
      "Calculus limits by Newton",
      "Decimal System with Zero"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 64,
    "category": "Metallurgy and Mathematics",
    "question": "Which Indian mathematician introduced the concept of negative numbers?",
    "options": [
      "Aryabhata",
      "Brahmagupta",
      "Bhaskara II",
      "Mahavira"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 65,
    "category": "Metallurgy and Mathematics",
    "question": "The 'Pingala's Chanda Shastra' is associated with which mathematical concept?",
    "options": [
      "Differential Calculus",
      "Binary Numbers",
      "Spherical Trigonometry",
      "Prime number factorization"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 66,
    "category": "Metallurgy and Mathematics",
    "question": "What is the unique feature of Indian trigonometry compared to Greek trigonometry?",
    "options": [
      "Use of Sine (Jya) function",
      "Use of Chord function",
      "Use of Secant only",
      "Absence of right triangles"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 67,
    "category": "Metallurgy and Mathematics",
    "question": "Which ancient Indian text contains the earliest known discussion of permutations and combinations?",
    "options": [
      "Lilavati",
      "Aryabhatiya",
      "Chandah Shastra",
      "Bijaganita"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 68,
    "category": "Military Science and Warfare (Dhanurveda & Niyuddha)",
    "question": "Which ancient Indian text is considered the most authoritative work on military strategy and statecraft?",
    "options": [
      "Manusmriti",
      "Kamasutra",
      "Hitopadesha",
      "Arthashastra"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 69,
    "category": "Military Science and Warfare (Dhanurveda & Niyuddha)",
    "question": "Who is regarded as the ancient Indian scholar who systematized military science and warfare strategies?",
    "options": [
      "Chanakya",
      "Bhishma",
      "Drona",
      "Chandragupta Maurya"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 70,
    "category": "Military Science and Warfare (Dhanurveda & Niyuddha)",
    "question": "What was the primary focus of military training in ancient India as described in the Arthashastra?",
    "options": [
      "Weapons handling only",
      "Physical body building fitness only",
      "Psychological psychological warfare only",
      "Combined training in weapons, strategy, and discipline"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 71,
    "category": "Military Science and Warfare (Dhanurveda & Niyuddha)",
    "question": "Which ancient Indian kingdom was particularly known for its advanced military formations like the 'Chakravyuha'?",
    "options": [
      "Chola Kingdom",
      "Maurya Empire",
      "Magadha",
      "Gupta Empire"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 72,
    "category": "Military Science and Warfare (Dhanurveda & Niyuddha)",
    "question": "What was the primary purpose of Niyuddha Kala in ancient India?",
    "options": [
      "Ritualistic dance and performing arts",
      "Military combat and self-defense",
      "Temple architecture design",
      "Agricultural farming techniques"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 73,
    "category": "Military Science and Warfare (Dhanurveda & Niyuddha)",
    "question": "Which ancient Indian text describes Niyuddha techniques and combat strategies?",
    "options": [
      "Natya Shastra",
      "Charaka Samhita",
      "Rigveda",
      "Agni Purana"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 74,
    "category": "Military Science and Warfare (Dhanurveda & Niyuddha)",
    "question": "Which warrior-sage is traditionally associated with the origin of Niyuddha in Indian culture?",
    "options": [
      "Sage Agastya",
      "Parshuram",
      "Sage Vashistha",
      "Sage Vishwamitra"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 75,
    "category": "Military Science and Warfare (Dhanurveda & Niyuddha)",
    "question": "Which of the following was a key principle of Niyuddha Kala?",
    "options": [
      "Brute physical force without any rules",
      "Absolute focus on avoiding any fitness training",
      "Discipline, ethics, and physical prowess",
      "Relying strictly on foreign warfare items"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 76,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "Which Vedic concept represents the deification and sacredness of nature?",
    "options": [
      "Purusha",
      "Karma",
      "Samsara",
      "Prakriti"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 77,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "In Vedic tradition, what does the term 'Prithvi' signify?",
    "options": [
      "God of Rain",
      "Mother Earth",
      "Spirit of the Wind",
      "Fire Element"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 78,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "Which Vedic practice reflects environmental conservation through ritual offerings?",
    "options": [
      "Sanyasa",
      "Yajna",
      "Vanaprastha",
      "Upanayana"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 79,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "Which Vedic text emphasizes the interconnectedness of all natural elements?",
    "options": [
      "Rigveda",
      "Atharvaveda",
      "Samaveda",
      "Yajurveda"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 80,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "The \"Paradigm Shift\" through IKS emphasizes:",
    "options": [
      "Blending ancient wisdom with modern scientific methods",
      "Completely replacing modern science with old beliefs",
      "Emphasizing only rote memorization of language",
      "Discarding all experimental forms of research"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 81,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "According to Bhartrhari, what is the indivisible unit of linguistic communication?",
    "options": [
      "Phoneme (Varna)",
      "Word (Pada)",
      "Sentence (Vakya)",
      "Syllable (Akshara)"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 82,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "The \"Vigyan Jyoti\" program encourages girls to pursue STEM fields by:",
    "options": [
      "Providing completely non-science streams",
      "Combining traditional Indian sciences with modern STEM",
      "Restricting research to humanities only",
      "Eliminating high school level certifications"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 83,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "Bhartrhari's view that language and reality are inseparable aligns with which concept?",
    "options": [
      "Shabda-pramana",
      "Pratyaksha-pramana",
      "Anumana-pramana",
      "Upamana-pramana"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 84,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "Which of the following is a key strategy to integrate IKS into modern education?",
    "options": [
      "Incorporate traditional texts in STEM curricula",
      "Teach only humanities subjects across universities",
      "Ban the use of modern technology tools",
      "Translate texts into foreign systems exclusively"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 85,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "In Panini's Ashtadhyayi, what is the primary mechanism for generating grammatical rules?",
    "options": [
      "Arbitrary tables of word forms",
      "Sutras with recursive operations",
      "Literal lists of sentences without structure",
      "Reliance on oral dictation alone"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 86,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "Which of the following is a focus area of the IKS Division established under the Ministry of Education?",
    "options": [
      "Organizing purely commercial industrial trade fairs",
      "Standardizing physical manual labor guidelines",
      "Integrating IKS into mainstream education and research",
      "Regulating international financial currency exchanges"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 87,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "How does IKS contribute to environmental sustainability today?",
    "options": [
      "Adapting ancient water management to modern ecology",
      "Standardizing heavy diesel factory plants",
      "Promoting massive global industrial clearing",
      "Discarding forestry laws completely"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 88,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "What makes Sanskrit uniquely suited for Natural Language Processing (NLP)?",
    "options": [
      "Lack of structure and random spelling",
      "Complex accents that change constantly",
      "Absence of written regular scripts",
      "Highly structured, rule-based grammar"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 89,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "What is the primary purpose of Chandas (prosody) in ancient Indian literature?",
    "options": [
      "Translating prose text to business records",
      "Structural framework for poetic composition",
      "Defining medicinal compound mix layouts",
      "Standardizing warfare boundary limits"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 90,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "Which Vedic text is the earliest known source for the study of Chandas?",
    "options": [
      "Rigveda",
      "Yajurveda",
      "Samaveda",
      "Atharvaveda"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 91,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "In prosody, a Guru (heavy syllable) is defined by:",
    "options": [
      "Pitch",
      "Tone",
      "Length",
      "Sound volume"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 92,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "What was the primary function of Gana (mnemonic syllables) in Sanskrit prosody?",
    "options": [
      "To compute compound monetary interest",
      "To classify poetic metres",
      "To detail physical exercise steps",
      "To label plant medical categories"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 93,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "Which of these is NOT one of the \"seven birds\" (major Sanskrit metres)?",
    "options": [
      "Gayatri",
      "Tristubh",
      "Jagati",
      "Kavya"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 94,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "How did metres contribute to literary architecture in ancient India?",
    "options": [
      "By making prose books heavier physically",
      "By providing rigid rhythmic frameworks for poetry",
      "By reducing the speed of oral storage",
      "By discarding vocal music guidelines"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 95,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "According to the Vedic model, how many levels (koshas) of consciousness are described?",
    "options": [
      "3",
      "4",
      "5",
      "7"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 96,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "Ancient Indian theory of speech (Vak) and cognition is primarily explored in which text?",
    "options": [
      "Kama Sutra",
      "Natya Shastra",
      "Charaka Samhita",
      "Mandukya Upanishad"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 97,
    "category": "Ecology, Environment, and Policy Integration",
    "question": "Which governmental initiative promotes IKS in current research and policy?",
    "options": [
      "AYUSH Mission",
      "Skill India Mission Only",
      "Digital India Portal Only",
      "Startup India Program Only"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 98,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian text explicitly mentions Anvikshiki as one of the four vital vidyas for statecraft?",
    "options": [
      "Manusmriti",
      "Arthashastra",
      "Ramayana",
      "Rigveda"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 99,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The term Anvikshiki primarily refers to:",
    "options": [
      "Agricultural farming processes",
      "External physical architectural setups",
      "Military logistics distribution",
      "Logical and philosophical reasoning"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 100,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Rajadharma in ancient Indian polity primarily emphasized:",
    "options": [
      "Absolute rule without accountability",
      "Duties and ethical responsibilities of a ruler",
      "Expanding empire borders through unchecked force",
      "Collecting high taxes without public works"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 101,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Kautilya's Arthashastra is fundamentally a treatise on:",
    "options": [
      "Devotional rituals and temple worship",
      "Classical music and dance steps",
      "Statecraft, economics, and political strategy",
      "Herbal remedies and medical processes"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 102,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The Shulba Sutras in ancient India primarily dealt with:",
    "options": [
      "Grammar rule formulations",
      "Astronomical star catalogs",
      "Geometry and construction of altars",
      "State revenue bookkeeping records"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 103,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian text provides detailed guidelines for revenue collection and taxation under the Mauryan administration?",
    "options": [
      "Ramayana",
      "Arthashastra",
      "Rigveda",
      "Samaveda"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 104,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "A key mechanism to integrate IKS into modern education is:",
    "options": [
      "Incorporating traditional texts in interdisciplinary curricula",
      "Making vocational training purely optional",
      "Isolating heritage studies from science labs",
      "Teaching text records only in regional zones"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 105,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The Paradigm Shift expected from IKS integration emphasizes:",
    "options": [
      "Rejecting modern scientific developments completely",
      "Glorifying historical records without analysis",
      "Restricting advanced research focus fields",
      "Blending ancient wisdom with modern scientific rigor"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 106,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "What is the primary focus of the Indian Knowledge System (IKS)?",
    "options": [
      "Studying western industrial frameworks",
      "Ancient Indian intellectual traditions and their applications",
      "Modern digital software programming modules",
      "Contemporary international policy law"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 107,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian text is considered the oldest and forms the foundation of the Vedic literature?",
    "options": [
      "Sama Veda",
      "Rigveda",
      "Atharva Veda",
      "Yajur Veda"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 108,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "In ancient Indian mathematics, which numeral system was developed that significantly influenced global mathematics?",
    "options": [
      "Roman Numeral Setup",
      "Binary Logic Only",
      "Decimal place value system",
      "Hexadecimal notation matrix"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 109,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Who is known as the 'Father of Indian Astronomy' for his seminal work 'Aryabhatiya'?",
    "options": [
      "Bhaskara I",
      "Varahamihira",
      "Aryabhata",
      "Brahmagupta"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 110,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian treatise is renowned for its detailed exposition on statecraft, economics, and military strategy?",
    "options": [
      "Manusmriti",
      "Arthashastra",
      "Hitopadesha",
      "Panchatantra"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 111,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "In the context of Indian linguistics, what is 'Panini' known for?",
    "options": [
      "Creating theatrical step sequences",
      "Writing classical medical manuals",
      "Composing a comprehensive grammar of Sanskrit",
      "Translating state finance rule sets"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 112,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian science focuses on health, wellness, and longevity through natural means?",
    "options": [
      "Dhanurveda",
      "Ayurveda",
      "Shilpa Shastra",
      "Gandharvaveda"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 113,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The 'Sulbasutras' are ancient Indian texts primarily concerned with which subject?",
    "options": [
      "Metrical poetry patterns",
      "Geometry and construction of altars",
      "Herbal compound treatments",
      "Classical music pitch formats"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 114,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian scholar is credited with the discovery of the concept of zero as a numeral?",
    "options": [
      "Aryabhata",
      "Brahmagupta",
      "Bhaskara II",
      "Varahamihira"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 115,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "In ancient Indian architecture, what is the significance of 'Vaastu Shastra'?",
    "options": [
      "It provides military marching line rules",
      "It provides guidelines on the design and layout of buildings and structures",
      "It describes internal body systems",
      "It lists metal melting formulas"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 116,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which of the following is a classical Indian dance form that originated in Tamil Nadu?",
    "options": [
      "Kathak",
      "Bharatanatyam",
      "Kathakali",
      "Odissi"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 117,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The ancient Indian text 'Charaka Samhita' is associated with which field?",
    "options": [
      "Astronomy",
      "Medicine",
      "Metallurgy",
      "Warfare"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 118,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian university was renowned for its vast library and attracted students from various parts of the world?",
    "options": [
      "Takshashila",
      "Nalanda",
      "Vikramashila",
      "Vallabhi"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 119,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "In the context of Indian philosophy, what does 'Advaita Vedanta' emphasize?",
    "options": [
      "Dual nature of every soul unit",
      "Non-dualism and the unity of the individual soul with the ultimate reality",
      "Complete focus on material accumulation",
      "Rejection of every form of spiritual concept"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 120,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Who authored the ancient Indian text 'Natya Shastra', which serves as a comprehensive guide on performing arts?",
    "options": [
      "Kalidasa",
      "Bharata Muni",
      "Abhinavagupta",
      "Bhasa"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 121,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The 'Panchatantra' is a collection of ancient Indian tales primarily intended to impart what?",
    "options": [
      "Military technical formulas",
      "Moral and ethical lessons",
      "Detailed planetary orbits data",
      "Construction layout principles"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 122,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian text is considered a foundational work on yoga philosophy?",
    "options": [
      "Hatha Yoga Pradipika",
      "Yoga Sutras of Patanjali",
      "Gheranda Samhita",
      "Shiva Samhita"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 123,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "In Indian classical music, what are the two primary systems?",
    "options": [
      "Carnatic and Hindustani",
      "Folk and Modern Devotional",
      "Vedic and Contemporary Ghazal",
      "Dhrupad and Tarana only"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 124,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian text deals with the principles of love and human relationships?",
    "options": [
      "Natya Shastra",
      "Kamasutra",
      "Manusmriti",
      "Hitopadesha"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 125,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The 'Bhagavad Gita' is a part of which larger Indian epic?",
    "options": [
      "Ramayana",
      "Mahabharata",
      "Raghuvamsha",
      "Buddhacharita"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 126,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian scholar made significant contributions to the field of metallurgy and is known for his work 'Rasaratnakara'?",
    "options": [
      "Charaka",
      "Susruta",
      "Nagarjuna",
      "Vagbhata"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 127,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which Indian system of knowledge focuses on ethical living, duties, and moral responsibilities?",
    "options": [
      "Dharma Shastra",
      "Artha Shastra",
      "Kama Shastra",
      "Moksha Shastra"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 128,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The ancient Indian science of 'Jyotisha' is primarily concerned with which field?",
    "options": [
      "Metallurgy and minting",
      "Astronomy and astrology",
      "Physical anatomy surgery",
      "Musical raga setups"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 129,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which Indian scripture contains detailed discussions on the four goals of life: Dharma, Artha, Kama, and Moksha?",
    "options": [
      "Arthashastra",
      "Kamasutra",
      "Manusmriti",
      "Rigveda"
    ],
    "correct": 2,
    "explanation": ""
  },
  {
    "id": 130,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The 'Brihat Samhita' by Varahamihira is an encyclopedic work covering topics related to which fields?",
    "options": [
      "Music, grammar, and literature",
      "Astronomy, meteorology, and architecture",
      "Medicine, surgery, and alchemy",
      "Warfare, logistics, and weapons"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 131,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian epic narrates the story of Lord Rama and his quest to rescue Sita?",
    "options": [
      "Mahabharata",
      "Ramayana",
      "Silappadikaram",
      "Kiratarjuniya"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 132,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "In Ayurveda, what does the term 'Tridosha' refer to?",
    "options": [
      "Three stages of human digestions",
      "Three fundamental bodily humors (Vata, Pitta, Kapha)",
      "Three main herbs for health mixes",
      "Three daily times for physical exercise"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 133,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian university was known for specializing in Buddhist studies and higher education?",
    "options": [
      "Vallabhi",
      "Nalanda",
      "Odantapuri",
      "Jagaddala"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 134,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The 'Ashtadhyayi' by Panini is a seminal work in which field?",
    "options": [
      "Mathematics",
      "Grammar and linguistics",
      "Astronomy",
      "Political Science"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 135,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which Indian knowledge tradition emphasizes meditation and self-realization?",
    "options": [
      "Vedanta",
      "Nyaya",
      "Vaisheshika",
      "Mimamsa"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 136,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which branch of Indian philosophy is primarily concerned with logic and reasoning?",
    "options": [
      "Nyaya",
      "Samkhya",
      "Yoga",
      "Carvaka"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 137,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The concept of 'Panch Mahabhuta' in Indian philosophy refers to which of the following?",
    "options": [
      "Five paths to self-liberation",
      "Five great elements (Earth, Water, Fire, Air, Space)",
      "Five daily values for ethical home living",
      "Five stages of text generation"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 138,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Who among the following is regarded as the pioneer of Indian logic (Nyaya)?",
    "options": [
      "Gautama",
      "Kanada",
      "Kapila",
      "Jaimini"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 139,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which of the following is NOT a classical Indian musical instrument?",
    "options": [
      "Sitar",
      "Veena",
      "Flute",
      "Guitar"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 140,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The 'Sushruta Samhita' is an ancient Indian text that deals with which field?",
    "options": [
      "Logic and Metaphysics",
      "Surgery and medicine",
      "Architecture and sculpting",
      "State laws and policing"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 141,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which Indian philosophy focuses on cause and effect and is considered dualistic in nature?",
    "options": [
      "Samkhya",
      "Advaita",
      "Nyaya",
      "Vaisheshika"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 142,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which of the following was an ancient Indian center of learning located in present-day Pakistan?",
    "options": [
      "Takshashila",
      "Nalanda",
      "Vikramashila",
      "Vallabhi"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 143,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The concept of 'Rasa' in Indian aesthetics refers to which of the following?",
    "options": [
      "Physical chemical dynamic values",
      "The essence or sentiment in performing arts",
      "Medical plants fluid levels",
      "Geometric pattern sizes"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 144,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Who composed the classical Sanskrit play 'Shakuntala'?",
    "options": [
      "Kalidasa",
      "Bhasa",
      "Bhavabhuti",
      "Harsha"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 145,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian scripture describes the duties and responsibilities of a ruler?",
    "options": [
      "Natya Shastra",
      "Arthashastra",
      "Kamasutra",
      "Charaka Samhita"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 146,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which text is considered the foundational scripture of the Samkhya philosophy?",
    "options": [
      "Samkhya Sutra",
      "Samkhya Karika",
      "Tattva Samasa",
      "Bhagavad Gita"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 147,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian text is known as the \"Fifth Veda\" due to its comprehensive nature?",
    "options": [
      "Ramayana",
      "Puranas",
      "Upanishads",
      "Mahabharata"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 148,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The concept of 'Karma' in Indian philosophy primarily refers to:",
    "options": [
      "Random luck events",
      "The law of cause and effect governing actions",
      "Total dynamic physical wealth units",
      "Social ranking positioning"
    ],
    "correct": 1,
    "explanation": ""
  },
  {
    "id": 149,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Who is considered the father of Ayurveda?",
    "options": [
      "Charaka",
      "Sushruta",
      "Dhanvantari",
      "Madhava"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 150,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which Indian scripture is primarily a dialogue between Nachiketa and Yama (the god of death)?",
    "options": [
      "Katha Upanishad",
      "Isha Upanishad",
      "Mundaka Upanishad",
      "Kena Upanishad"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 151,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which of the following is NOT a traditional Indian martial art?",
    "options": [
      "Kalaripayattu",
      "Silambam",
      "Thang-Ta",
      "Judo"
    ],
    "correct": 3,
    "explanation": ""
  },
  {
    "id": 152,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "The 'Puranas' primarily deal with:",
    "options": [
      "History, mythology, and cosmology",
      "State accounting systems",
      "Medicinal compound properties",
      "Grammar rule mechanics"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 153,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which ancient Indian text describes the laws of motion and gravity before Newton?",
    "options": [
      "Surya Siddhanta",
      "Lilavati",
      "Aryabhatiya",
      "Charaka Samhita"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 154,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "What is the literal meaning of 'Vedanta'?",
    "options": [
      "End of the Vedas",
      "Core of the Rituals",
      "Language of the Scholars",
      "Beginning of the Text"
    ],
    "correct": 0,
    "explanation": ""
  },
  {
    "id": 155,
    "category": "Polity, Statecraft, and Epistemology",
    "question": "Which Indian philosophy emphasizes devotion (bhakti) as a path to liberation?",
    "options": [
      "Jnana Yoga",
      "Bhakti Yoga",
      "Karma Yoga",
      "Raja Yoga"
    ],
    "correct": 1,
    "explanation": ""
  }
]);
