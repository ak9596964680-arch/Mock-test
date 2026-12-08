const CONSTABLE_MOCK_1 = [
  // ==========================================
  // SECTION A: GENERAL ENGLISH (Q1 - Q25)
  // ==========================================
  {
    id: 1,
    section: "General English",
    q: "Fill in the blanks with suitable articles: She bought ___ umbrella and ___ pair of shoes from the market.",
    options: ["an, the", "a, an", "an, a", "the, the"],
    answer: 2,
    explanation: "'Umbrella' begins with a vowel sound (/ʌ/), so 'an'; 'pair of shoes' begins with a consonant sound (/p/), so 'a'."
  },
  {
    id: 2,
    section: "General English",
    q: "Fill in the blanks with suitable articles: ___ Ganga is ___ longest river of India.",
    options: ["The, a", "The, the", "No article, the", "A, the"],
    answer: 1,
    explanation: "Definite article 'The' is used before names of rivers and before superlative adjectives ('longest')."
  },
  {
    id: 3,
    section: "General English",
    q: "Identify the type of the clause 'that he is honest' in: I know that he is honest.",
    options: ["Noun clause", "Principal clause", "Adverb clause", "Adjective clause"],
    answer: 0,
    explanation: "It acts as the direct object of the transitive verb 'know' ('know what?' -> 'that he is honest')."
  },
  {
    id: 4,
    section: "General English",
    q: "Identify the type of the clause 'who lives next door' in: The man who lives next door is a doctor.",
    options: ["Noun clause", "Adverb clause", "Adjective clause", "Principal clause"],
    answer: 2,
    explanation: "It qualifies the noun phrase 'The man', functioning as an adjective (relative) clause."
  },
  {
    id: 5,
    section: "General English",
    q: "Fill in the blank with the correct pronoun: Neither of the boys has brought ___ book.",
    options: ["them", "their", "its", "his"],
    answer: 3,
    explanation: "'Neither of the boys' takes a singular verb ('has') and singular pronoun ('his')."
  },
  {
    id: 6,
    section: "General English",
    q: "Choose the correct pronoun: Between you and ___, the plan is risky.",
    options: ["my", "I", "myself", "me"],
    answer: 3,
    explanation: "After the preposition 'between', the objective case pronoun 'me' is required."
  },
  {
    id: 7,
    section: "General English",
    q: "Choose the correct homophone: The ___ of the college addressed the students.",
    options: ["principally", "principals", "principle", "principal"],
    answer: 3,
    explanation: "'Principal' refers to the head of a college/school; 'principle' means a rule or moral truth."
  },
  {
    id: 8,
    section: "General English",
    q: "Choose the correct homophone: She bought pens and ___ from the shop.",
    options: ["stationary", "stationery", "stationer", "stationing"],
    answer: 1,
    explanation: "'Stationery' (with 'e') refers to writing/office supplies; 'stationary' (with 'a') means not moving."
  },
  {
    id: 9,
    section: "General English",
    q: "By next June, he ___ his degree.",
    options: ["completed", "has completed", "will have completed", "will complete"],
    answer: 2,
    explanation: "'By next June' indicates an action completed before a specific future time -> future perfect tense."
  },
  {
    id: 10,
    section: "General English",
    q: "I ___ in Jammu since 2015.",
    options: ["was living", "lived", "have been living", "am living"],
    answer: 2,
    explanation: "An action starting in the past ('since 2015') and continuing into the present takes present perfect continuous."
  },
  {
    id: 11,
    section: "General English",
    q: "Find the part that contains an error: 'He do not / know the answer / to this question / asked by the teacher'",
    options: ["He do not", "know the answer", "to this question", "asked by the teacher"],
    answer: 0,
    explanation: "Third-person singular subject 'He' requires 'does not' instead of 'do not'."
  },
  {
    id: 12,
    section: "General English",
    q: "Find the part that contains an error: 'Each of the boys / have completed / their assignment / before the deadline'",
    options: ["Each of the boys", "have completed", "their assignment", "before the deadline"],
    answer: 1,
    explanation: "'Each of the boys' is grammatically singular and requires 'has completed'."
  },
  {
    id: 13,
    section: "General English",
    q: "Identify the sentence with correct punctuation.",
    options: [
      "\"Where are you going,\" asked Rina.",
      "\"Where are you going\" asked Rina?",
      "\"Where are you going?\" Asked Rina.",
      "\"Where are you going?\" asked Rina."
    ],
    answer: 3,
    explanation: "The question mark belongs inside the quotation marks, followed by lowercase 'asked Rina.'"
  },
  {
    id: 14,
    section: "General English",
    q: "Identify the sentence with correct punctuation.",
    options: [
      "I bought apples, oranges, and bananas from the market.",
      "I bought, apples, oranges and bananas from the market.",
      "I bought apples; oranges, and bananas from the market.",
      "I bought apples oranges, and bananas from the market."
    ],
    answer: 0,
    explanation: "Items in a series are separated cleanly by commas."
  },
  {
    id: 15,
    section: "General English",
    q: "Select the synonym of the word: Candid",
    options: ["Modest", "Extraordinary", "Frank", "Archaic"],
    answer: 2,
    explanation: "'Candid' means truthful, straightforward, and frank."
  },
  {
    id: 16,
    section: "General English",
    q: "Select the synonym of the word: Ancient",
    options: ["Archaic", "Concise", "Beginner", "Opaque"],
    answer: 0,
    explanation: "Both 'ancient' and 'archaic' refer to things belonging to a very old/former era."
  },
  {
    id: 17,
    section: "General English",
    q: "Select the antonym of the word: Brief",
    options: ["Hide", "Stingy", "Unlucky", "Lengthy"],
    answer: 3,
    explanation: "'Brief' means short/concise; its antonym is 'lengthy'."
  },
  {
    id: 18,
    section: "General English",
    q: "Select the antonym of the word: Abundant",
    options: ["Thoughtful", "Scarce", "Expert", "Agree"],
    answer: 1,
    explanation: "'Abundant' means plentiful; its opposite is 'scarce'."
  },
  {
    id: 19,
    section: "General English",
    q: "Select the antonym of the word: Courageous",
    options: ["Carefree", "Defer", "Cowardly", "Enlarge"],
    answer: 2,
    explanation: "The opposite of brave/courageous is 'cowardly'."
  },
  {
    id: 20,
    section: "General English",
    q: "Select the related word: Hot : Cold :: Day : ?",
    options: ["Light", "Morning", "Night", "Sun"],
    answer: 2,
    explanation: "Antonym pair: Hot is opposite to Cold, just as Day is opposite to Night."
  },
  {
    id: 21,
    section: "General English",
    q: "Select the related word: Pen : Write :: Knife : ?",
    options: ["Cut", "Kitchen", "Steel", "Sharp"],
    answer: 0,
    explanation: "Tool-to-function relationship: a pen is used to write; a knife is used to cut."
  },
  {
    id: 22,
    section: "General English",
    q: "Choose the correct meaning of the idiom: 'A blessing in disguise'",
    options: [
      "To deliberately ignore something",
      "To work late into the night",
      "Something good that seems bad at first",
      "To say exactly the right thing"
    ],
    answer: 2,
    explanation: "'A blessing in disguise' refers to an apparent misfortune that eventually has good results."
  },
  {
    id: 23,
    section: "General English",
    q: "Choose the correct meaning of the idiom: 'Break the ice'",
    options: [
      "To work late into the night",
      "In a state of confusion",
      "To stop working for the day",
      "To start a conversation in an awkward situation"
    ],
    answer: 3,
    explanation: "'Break the ice' means to relieve tension and initiate conversation."
  },
  {
    id: 24,
    section: "General English",
    q: "Fill in the blank: He is good ___ mathematics.",
    options: ["in", "with", "on", "at"],
    answer: 3,
    explanation: "Standard preposition collocation is 'good at' a subject or skill."
  },
  {
    id: 25,
    section: "General English",
    q: "Fill in the blank: She is afraid ___ snakes.",
    options: ["by", "with", "from", "of"],
    answer: 3,
    explanation: "Standard preposition collocation is 'afraid of'."
  },

  // ==========================================
  // SECTION B: GENERAL KNOWLEDGE — INDIA & WORLD (Q26 - Q45)
  // ==========================================
  {
    id: 26,
    section: "General Knowledge",
    q: "Who was the first Health Minister of independent India?",
    options: ["Rajkumari Amrit Kaur", "Maulana Abul Kalam Azad", "Sardar Vallabhbhai Patel", "Jagjivan Ram"],
    answer: 0,
    explanation: "Rajkumari Amrit Kaur served as independent India's first Minister of Health from 1947 to 1957."
  },
  {
    id: 27,
    section: "General Knowledge",
    q: "Who was the Prime Minister of Britain at the time of India's independence in 1947?",
    options: ["Winston Churchill", "Clement Attlee", "Ramsay MacDonald", "Neville Chamberlain"],
    answer: 1,
    explanation: "Clement Attlee of the Labour Party was Prime Minister of the UK when India gained independence in August 1947."
  },
  {
    id: 28,
    section: "General Knowledge",
    q: "Who founded the Swaraj Party in 1923?",
    options: [
      "Mahatma Gandhi and Jawaharlal Nehru",
      "Motilal Nehru and C. R. Das",
      "Subhas Chandra Bose and Sardar Patel",
      "Bal Gangadhar Tilak and Lala Lajpat Rai"
    ],
    answer: 1,
    explanation: "Chittaranjan Das and Motilal Nehru established the Swaraj Party in 1923."
  },
  {
    id: 29,
    section: "General Knowledge",
    q: "Who was the first woman Chief Minister of an Indian state?",
    options: ["Nandini Satpathy", "Jayalalithaa", "Sucheta Kripalani", "Mamata Banerjee"],
    answer: 2,
    explanation: "Sucheta Kripalani became Chief Minister of Uttar Pradesh in 1963."
  },
  {
    id: 30,
    section: "General Knowledge",
    q: "Who among the following is famously known as 'Desh Ratna'?",
    options: ["Dr. Rajendra Prasad", "Dadabhai Naoroji", "Bhagat Singh", "Madan Mohan Malaviya"],
    answer: 0,
    explanation: "India's first President, Dr. Rajendra Prasad, was popularly known as 'Desh Ratna'."
  },
  {
    id: 31,
    section: "General Knowledge",
    q: "Who won the Nobel Peace Prize in 2026?",
    options: ["Navi Pillay", "Narges Mohammadi", "Maria Ressa", "Malala Yousafzai"],
    answer: 0,
    explanation: "South African jurist and former UN High Commissioner for Human Rights Navi Pillay won the 2026 Nobel Peace Prize."
  },
  {
    id: 32,
    section: "General Knowledge",
    q: "In which year was India's first indigenous aircraft carrier, INS Vikrant, commissioned into the Indian Navy?",
    options: ["2019", "2020", "2022", "2024"],
    answer: 2,
    explanation: "Indigenous INS Vikrant was commissioned at Kochi on 2 September 2022."
  },
  {
    id: 33,
    section: "General Knowledge",
    q: "Where is the secretariat/headquarters of the UNFCCC located?",
    options: ["Geneva, Switzerland", "Bonn, Germany", "Nairobi, Kenya", "Vienna, Austria"],
    answer: 1,
    explanation: "The United Nations Framework Convention on Climate Change (UNFCCC) secretariat is in Bonn, Germany."
  },
  {
    id: 34,
    section: "General Knowledge",
    q: "How many permanent members are there in the United Nations Security Council (UNSC)?",
    options: ["3", "5", "10", "15"],
    answer: 1,
    explanation: "China, France, Russia, the UK, and the USA are the 5 permanent members of the 15-member UNSC."
  },
  {
    id: 35,
    section: "General Knowledge",
    q: "Arrange the following gases in Earth's lower atmosphere in increasing order of their abundance:",
    options: [
      "Argon < Carbon dioxide < Oxygen < Nitrogen",
      "Carbon dioxide < Argon < Oxygen < Nitrogen",
      "Carbon dioxide < Oxygen < Argon < Nitrogen",
      "Argon < Oxygen < Carbon dioxide < Nitrogen"
    ],
    answer: 1,
    explanation: "Dry air composition: CO2 (~0.04%) < Argon (~0.93%) < Oxygen (~20.95%) < Nitrogen (~78.08%)."
  },
  {
    id: 36,
    section: "General Knowledge",
    q: "Which Article of the Constitution of India abolishes 'untouchability'?",
    options: ["Article 14", "Article 15", "Article 17", "Article 21"],
    answer: 2,
    explanation: "Article 17 abolishes untouchability and forbids its practice in any form."
  },
  {
    id: 37,
    section: "General Knowledge",
    q: "What is the official currency of Bhutan?",
    options: ["Taka", "Ngultrum", "Rufiyaa", "Kyat"],
    answer: 1,
    explanation: "The Bhutanese Ngultrum (BTN) is the official currency of Bhutan."
  },
  {
    id: 38,
    section: "General Knowledge",
    q: "What is the capital city of Myanmar?",
    options: ["Yangon", "Mandalay", "Naypyidaw", "Bangkok"],
    answer: 2,
    explanation: "Naypyidaw is the administrative capital of Myanmar."
  },
  {
    id: 39,
    section: "General Knowledge",
    q: "Which of the following is a Kharif crop in India?",
    options: ["Wheat", "Gram", "Paddy (Rice)", "Mustard"],
    answer: 2,
    explanation: "Paddy (rice) is a major Kharif crop sown at the onset of the monsoon; wheat, gram, and mustard are Rabi crops."
  },
  {
    id: 40,
    section: "General Knowledge",
    q: "Which Indian state has the longest coastline?",
    options: ["Maharashtra", "Tamil Nadu", "Andhra Pradesh", "Gujarat"],
    answer: 3,
    explanation: "Among Indian states, Gujarat has the longest coastline."
  },
  {
    id: 41,
    section: "General Knowledge",
    q: "Where is the secretariat of SAARC located?",
    options: ["New Delhi, India", "Kathmandu, Nepal", "Dhaka, Bangladesh", "Colombo, Sri Lanka"],
    answer: 1,
    explanation: "The SAARC Secretariat is located in Kathmandu, Nepal."
  },
  {
    id: 42,
    section: "General Knowledge",
    q: "In which year was the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) passed?",
    options: ["2002", "2005", "2007", "2009"],
    answer: 1,
    explanation: "The Act was passed by Parliament in August 2005."
  },
  {
    id: 43,
    section: "General Knowledge",
    q: "What is the primary objective of the PM Vishwakarma scheme?",
    options: [
      "Free smartphones to rural students",
      "Skill upgradation, toolkit/credit support, and market access for traditional artisans and craftspeople",
      "Subsidized fertilizers for large commercial farms",
      "Urban metro rail expansion in Tier-1 cities"
    ],
    answer: 1,
    explanation: "PM Vishwakarma supports traditional artisans and craftspeople with training, toolkits, collateral-free credit, and market linkage."
  },
  {
    id: 44,
    section: "General Knowledge",
    q: "Who is regarded as the 'Father of the Indian Space Programme'?",
    options: ["Homi J. Bhabha", "Vikram Sarabhai", "Satish Dhawan", "A. P. J. Abdul Kalam"],
    answer: 1,
    explanation: "Dr. Vikram Sarabhai pioneered India's space programme and helped establish ISRO."
  },
  {
    id: 45,
    section: "General Knowledge",
    q: "Which was India's first privately developed orbital rocket to successfully reach Low Earth Orbit (LEO)?",
    options: ["Agnibaan SOrTeD", "Vikram-1", "SSLV", "PSLV"],
    answer: 1,
    explanation: "Skyroot Aerospace's Vikram-1 successfully placed payloads into Low Earth Orbit on 18 July 2026."
  },

  // ==========================================
  // SECTION C: J&K SPECIFIC GK (Q46 - Q55)
  // ==========================================
  {
    id: 46,
    section: "J&K Specific GK",
    q: "According to Census 2011, which is the least populous district in the Union Territory of Jammu & Kashmir?",
    options: ["Ramban", "Shopian", "Kishtwar", "Ganderbal"],
    answer: 2,
    explanation: "Kishtwar (population ~2.30 lakh in Census 2011) is the least populous district in J&K UT."
  },
  {
    id: 47,
    section: "J&K Specific GK",
    q: "How many Ramsar wetland sites are located in Jammu & Kashmir?",
    options: ["3", "4", "5", "7"],
    answer: 2,
    explanation: "The 5 Ramsar sites in J&K are Wular Lake, Hokera Wetland, Surinsar-Mansar Lakes, Hygam, and Shallbugh."
  },
  {
    id: 48,
    section: "J&K Specific GK",
    q: "Who served as the last Governor of the erstwhile State of Jammu & Kashmir before its reorganization in 2019?",
    options: ["N. N. Vohra", "Satya Pal Malik", "Girish Chandra Murmu", "Jagmohan"],
    answer: 1,
    explanation: "Satya Pal Malik was the last Governor of J&K state prior to October 2019."
  },
  {
    id: 49,
    section: "J&K Specific GK",
    q: "What did the three white vertical stripes on the former flag of Jammu & Kashmir represent?",
    options: [
      "The three major rivers: Jhelum, Chenab, and Indus",
      "The three distinct regions: Jammu, Kashmir, and Ladakh",
      "The three main seasons of the valley",
      "Peace, prosperity, and justice"
    ],
    answer: 1,
    explanation: "The three white stripes represented the three regions of Jammu, Kashmir, and Ladakh."
  },
  {
    id: 50,
    section: "J&K Specific GK",
    q: "Which of the following is a major tributary of the Chenab River?",
    options: ["Lidder", "Sind", "Marusudar", "Pohru"],
    answer: 2,
    explanation: "Marusudar (in Kishtwar) is the largest right-bank tributary of the Chenab; Lidder, Sind, and Pohru feed the Jhelum."
  },
  {
    id: 51,
    section: "J&K Specific GK",
    q: "What is the latitudinal extent of Jammu & Kashmir?",
    options: [
      "32°17' N to 37°05' N",
      "28°15' N to 34°10' N",
      "30°05' N to 35°40' N",
      "34°10' N to 38°20' N"
    ],
    answer: 0,
    explanation: "Jammu & Kashmir lies between 32°17' N and 37°05' N latitude."
  },
  {
    id: 52,
    section: "J&K Specific GK",
    q: "The historic Battle of Gumat (1808) in Jammu was fought between which two forces?",
    options: [
      "Mughal forces and Raja Ranjit Dev",
      "Sikh forces and Jammu Dogra forces",
      "British East India Company and Maharaja Gulab Singh",
      "Afghan forces and Zorawar Singh"
    ],
    answer: 1,
    explanation: "Fought near Jammu in 1808 between Sikh forces (under Hukam Singh Chimni) and Jammu Dogra forces (under Mian Mota)."
  },
  {
    id: 53,
    section: "J&K Specific GK",
    q: "Which species has been declared the official Union Territory Butterfly of Jammu & Kashmir?",
    options: ["Kaiser-i-Hind", "Blue Duke", "Blue Pansy (Junonia orithya)", "Common Mormon"],
    answer: 2,
    explanation: "The Blue Pansy (Junonia orithya) was notified as the official UT butterfly of J&K in 2023."
  },
  {
    id: 54,
    section: "J&K Specific GK",
    q: "How many directly elected seats are there in the Jammu & Kashmir Legislative Assembly after delimitation?",
    options: ["83", "87", "90", "114"],
    answer: 2,
    explanation: "After delimitation, the J&K Legislative Assembly has 90 directly elected seats (43 in Jammu, 47 in Kashmir)."
  },
  {
    id: 55,
    section: "J&K Specific GK",
    q: "'Dumhal' is a traditional folk dance primarily performed by men of which community in Kashmir?",
    options: ["Gujjar", "Wattal", "Bakarwal", "Dogra"],
    answer: 1,
    explanation: "Dumhal is performed on festive occasions by men of the Wattal community in Kashmir."
  },

  // ==========================================
  // SECTION D: NUMERICAL & REASONING ABILITY (Q56 - Q80)
  // ==========================================
  {
    id: 56,
    section: "Numerical & Reasoning",
    q: "What is the smallest number that should be added to 1792 so that the sum is exactly divisible by 11?",
    options: ["6", "2", "1", "5"],
    answer: 2,
    explanation: "1792 ÷ 11 gives remainder 10; adding 1 gives 1793 (11 × 163), which is divisible by 11."
  },
  {
    id: 57,
    section: "Numerical & Reasoning",
    q: "A shopkeeper sells an article at a loss of 5% for Rs. 1900. The cost price of the article is:",
    options: ["Rs. 2200", "Rs. 2000", "Rs. 2400", "Rs. 1200"],
    answer: 1,
    explanation: "CP = 1900 / 0.95 = Rs. 2000."
  },
  {
    id: 58,
    section: "Numerical & Reasoning",
    q: "The marked price of a shirt is Rs. 1500. After a discount of 15%, its selling price becomes:",
    options: ["Rs. 1019", "Rs. 1275", "Rs. 1403", "Rs. 1147"],
    answer: 1,
    explanation: "15% of 1500 = 225; SP = 1500 - 225 = Rs. 1275."
  },
  {
    id: 59,
    section: "Numerical & Reasoning",
    q: "A car travels 400 km at a uniform speed of 50 km/h. The time taken is:",
    options: ["8 hours", "3 hours", "7 hours", "13 hours"],
    answer: 0,
    explanation: "Time = Distance / Speed = 400 / 50 = 8 hours."
  },
  {
    id: 60,
    section: "Numerical & Reasoning",
    q: "A man covers a certain distance at 40 km/h and returns the same distance at 10 km/h. His average speed for the whole journey is:",
    options: ["11 km/h", "16 km/h", "19 km/h", "14 km/h"],
    answer: 1,
    explanation: "Average speed = (2 × 40 × 10) / (40 + 10) = 800 / 50 = 16 km/h."
  },
  {
    id: 61,
    section: "Numerical & Reasoning",
    q: "Find the simple interest on Rs. 6000 at 12% per annum for 4 years.",
    options: ["Rs. 3456", "Rs. 2304", "Rs. 2880", "Rs. 4320"],
    answer: 2,
    explanation: "SI = (6000 × 12 × 4) / 100 = Rs. 2880."
  },
  {
    id: 62,
    section: "Numerical & Reasoning",
    q: "The average of five numbers is 42. If four of them are 52, 35, 24, and 62, the fifth number is:",
    options: ["57", "33", "41", "37"],
    answer: 3,
    explanation: "Total = 5 × 42 = 210. Sum of four = 52 + 35 + 24 + 62 = 173. Fifth = 210 - 173 = 37."
  },
  {
    id: 63,
    section: "Numerical & Reasoning",
    q: "A can finish a piece of work in 15 days and B in 10 days. Working together, they will finish it in:",
    options: ["2 days", "3 days", "6 days", "8 days"],
    answer: 2,
    explanation: "Together = (15 × 10) / (15 + 10) = 150 / 25 = 6 days."
  },
  {
    id: 64,
    section: "Numerical & Reasoning",
    q: "The price of an article is first increased by 20% and then decreased by 10%. The net change in its price is:",
    options: ["7% increase", "10% increase", "9% increase", "8% increase"],
    answer: 3,
    explanation: "Net change = +20 - 10 + (20 × -10)/100 = +10 - 2 = +8% increase."
  },
  {
    id: 65,
    section: "Numerical & Reasoning",
    q: "Find the value of 0.7 × 0.7 + 1.6 ÷ 0.4:",
    options: ["4.49", "4.69", "4.59", "4.39"],
    answer: 0,
    explanation: "0.7 × 0.7 = 0.49; 1.6 ÷ 0.4 = 4; 0.49 + 4 = 4.49."
  },
  {
    id: 66,
    section: "Numerical & Reasoning",
    q: "The sum of the ages of a father and his son is 44 years. If the father is 3 times as old as the son, the son's age is:",
    options: ["7 years", "15 years", "16 years", "11 years"],
    answer: 3,
    explanation: "3x + x = 44 => 4x = 44 => x = 11 years."
  },
  {
    id: 67,
    section: "Numerical & Reasoning",
    q: "Simplify: 45 + 5 × 5 - 12 ÷ 2 = ?",
    options: ["64", "58", "76", "88"],
    answer: 0,
    explanation: "By BODMAS: 45 + (5 × 5) - (12 ÷ 2) = 45 + 25 - 6 = 64."
  },
  {
    id: 68,
    section: "Numerical & Reasoning",
    q: "The H.C.F. of 30 and 66 is:",
    options: ["6", "3", "4", "8"],
    answer: 0,
    explanation: "30 = 2 × 3 × 5 and 66 = 2 × 3 × 11; highest common factor is 2 × 3 = 6."
  },
  {
    id: 69,
    section: "Numerical & Reasoning",
    q: "If A = 1, B = 2, C = 3 ... Z = 26, what is the sum of the values of the letters in the word 'FIG'?",
    options: ["20", "16", "18", "22"],
    answer: 3,
    explanation: "F(6) + I(9) + G(7) = 22."
  },
  {
    id: 70,
    section: "Numerical & Reasoning",
    q: "Find the missing letter: A, Z, B, Y, C, ?",
    options: ["W", "Z", "X", "Y"],
    answer: 2,
    explanation: "Alternating forward from A (A, B, C) and backward from Z (Z, Y, X)."
  },
  {
    id: 71,
    section: "Numerical & Reasoning",
    q: "In a certain code language, BOOK is written as ZMMI. How will LAMP be written in the same code?",
    options: ["NCOR", "JYKN", "ODPS", "MBNQ"],
    answer: 1,
    explanation: "Each letter shifts backward by 2 positions: L(-2)=J, A(-2)=Y, M(-2)=K, P(-2)=N -> JYKN."
  },
  {
    id: 72,
    section: "Numerical & Reasoning",
    q: "What is the angle between the hour hand and the minute hand of a clock at 10:00?",
    options: ["42°", "60°", "48°", "90°"],
    answer: 1,
    explanation: "At 10:00, the hands are 2 hour divisions apart: 2 × 30° = 60°."
  },
  {
    id: 73,
    section: "Numerical & Reasoning",
    q: "Pointing to a photograph, Mohan said, 'He is the son of the only son of my grandfather.' How is the person related to Mohan?",
    options: ["Nephew", "Cousin", "Brother", "Uncle"],
    answer: 2,
    explanation: "Only son of Mohan's grandfather = Mohan's father; his son = Mohan's brother."
  },
  {
    id: 74,
    section: "Numerical & Reasoning",
    q: "A man walks 3 km towards the north, then turns left and walks 4 km. How far is he from his starting point?",
    options: ["5 km", "7 km", "2 km", "9 km"],
    answer: 0,
    explanation: "Right triangle with sides 3 km and 4 km: √(3² + 4²) = √25 = 5 km."
  },
  {
    id: 75,
    section: "Numerical & Reasoning",
    q: "Find the number that completes the analogy: 9 : 19 :: 10 : ?",
    options: ["29", "21", "27", "19"],
    answer: 1,
    explanation: "Pattern: (n × 2) + 1 -> 9 × 2 + 1 = 19; 10 × 2 + 1 = 21."
  },
  {
    id: 76,
    section: "Numerical & Reasoning",
    q: "Statements: All metals are conductors. No conductor is an insulator. Conclusions: I. No metal is an insulator. II. Some insulators are metals.",
    options: [
      "Only conclusion I follows",
      "Only conclusion II follows",
      "Both I and II follow",
      "Neither I nor II follows"
    ],
    answer: 0,
    explanation: "Since all metals are inside conductors and no conductor is an insulator, no metal can be an insulator (Conclusion I follows)."
  },
  {
    id: 77,
    section: "Numerical & Reasoning",
    q: "If the 7th of a month falls on a Saturday, what day will the 22nd of the same month be?",
    options: ["Friday", "Tuesday", "Monday", "Sunday"],
    answer: 3,
    explanation: "22 - 7 = 15 days = 2 weeks + 1 odd day. Saturday + 1 day = Sunday."
  },
  {
    id: 78,
    section: "Numerical & Reasoning",
    q: "Find the odd one out: 81, 14, 36, 121",
    options: ["81", "14", "36", "121"],
    answer: 1,
    explanation: "81 (9²), 36 (6²), and 121 (11²) are perfect squares; 14 is not."
  },
  {
    id: 79,
    section: "Numerical & Reasoning",
    q: "In a class, Monica ranks 7th from the top and 25th from the bottom. How many students are there in the class?",
    options: ["31", "22", "37", "28"],
    answer: 0,
    explanation: "Total students = 7 + 25 - 1 = 31."
  },
  {
    id: 80,
    section: "Numerical & Reasoning",
    q: "If '+' means '×', '-' means '÷', '×' means '-' and '÷' means '+', then 18 ÷ 6 - 6 × 9 + 1 = ?",
    options: ["6", "11", "7", "10"],
    answer: 3,
    explanation: "Replacing signs: 18 + 6 ÷ 6 - 9 × 1 = 18 + 1 - 9 = 10."
  },

  // ==========================================
  // SECTION E: BASIC CONCEPTS OF COMPUTERS & GENERAL SCIENCE (Q81 - Q100)
  // ==========================================
  {
    id: 81,
    section: "Computer Awareness",
    q: "Which of the following is the highest unit of data storage among the given options?",
    options: ["Terabyte (TB)", "Petabyte (PB)", "Exabyte (EB)", "Yottabyte (YB)"],
    answer: 3,
    explanation: "In standard byte hierarchy: TB < PB < EB < ZB < YB (Yottabyte)."
  },
  {
    id: 82,
    section: "Computer Awareness",
    q: "What is the default file extension of a Microsoft Word document from MS Word 2007 onwards?",
    options: [".doc", ".docx", ".txt", ".rtf"],
    answer: 1,
    explanation: "MS Word 2007 introduced the XML-based '.docx' format as default."
  },
  {
    id: 83,
    section: "Computer Awareness",
    q: "In email terminology, what does 'BCC' stand for?",
    options: ["Basic Carbon Copy", "Blind Carbon Copy", "Bulk Copy Control", "Backup Carbon Copy"],
    answer: 1,
    explanation: "Blind Carbon Copy hides recipients' email addresses from other recipients."
  },
  {
    id: 84,
    section: "Computer Awareness",
    q: "Which electronic component was primarily used in third-generation computers?",
    options: ["Vacuum tubes", "Transistors", "Integrated Circuits (ICs)", "Microprocessors"],
    answer: 2,
    explanation: "1st gen: Vacuum tubes; 2nd gen: Transistors; 3rd gen: Integrated Circuits (ICs); 4th gen: Microprocessors."
  },
  {
    id: 85,
    section: "Computer Awareness",
    q: "Which of the following protects a computer network from unauthorized access?",
    options: ["Firewall", "Modem", "Compiler", "Spooler"],
    answer: 0,
    explanation: "A firewall filters incoming and outgoing network traffic to block unauthorized access."
  },
  {
    id: 86,
    section: "Computer Awareness",
    q: "Which of the following is a non-impact printer?",
    options: ["Dot-matrix printer", "Daisy-wheel printer", "Line printer", "Laser printer"],
    answer: 3,
    explanation: "Laser and inkjet printers print without physically striking an inked ribbon against paper."
  },
  {
    id: 87,
    section: "Computer Awareness",
    q: "Where is the BIOS (Basic Input/Output System) stored in a computer?",
    options: ["RAM", "ROM / Flash EEPROM on the motherboard", "Cache memory", "Hard disk drive"],
    answer: 1,
    explanation: "BIOS firmware is stored in non-volatile ROM/EEPROM memory on the motherboard."
  },
  {
    id: 88,
    section: "Computer Awareness",
    q: "What is 'Phishing' in cybersecurity?",
    options: [
      "A virus that deletes system boot files",
      "A fraudulent attempt to steal sensitive details like passwords or OTPs by posing as a trustworthy source",
      "A utility to compress large video files",
      "A method of cooling the CPU"
    ],
    answer: 1,
    explanation: "Phishing uses deceptive messages or fake websites to trick users into revealing sensitive credentials."
  },
  {
    id: 89,
    section: "Computer Awareness",
    q: "Who invented the World Wide Web (WWW)?",
    options: ["Charles Babbage", "Vint Cerf", "Tim Berners-Lee", "Alan Turing"],
    answer: 2,
    explanation: "Tim Berners-Lee invented the World Wide Web in 1989 at CERN."
  },
  {
    id: 90,
    section: "Computer Awareness",
    q: "In Microsoft Excel, what is the 'active cell'?",
    options: [
      "Always cell A1",
      "The currently selected cell where data/formulas are entered and highlighted by a border",
      "Any cell containing a numeric formula",
      "The bottom-right cell of the sheet"
    ],
    answer: 1,
    explanation: "The active cell is the currently selected cell receiving keyboard input, shown in the Name Box."
  },
  {
    id: 91,
    section: "Computer Awareness",
    q: "Which keyboard shortcut is used to 'Undo' the last action in Windows applications?",
    options: ["Ctrl + Y", "Ctrl + Z", "Ctrl + X", "Ctrl + U"],
    answer: 1,
    explanation: "Ctrl + Z undoes the previous action; Ctrl + Y redoes it."
  },
  {
    id: 92,
    section: "Computer Awareness",
    q: "Which type of computer memory is volatile and loses its data when power is turned off?",
    options: ["ROM", "RAM", "Hard Disk", "SSD"],
    answer: 1,
    explanation: "RAM (Random Access Memory) is volatile primary memory."
  },
  {
    id: 93,
    section: "Computer Awareness",
    q: "What does 'HTTP' stand for in a web address?",
    options: [
      "HyperText Transfer Protocol",
      "High Transfer Text Process",
      "Hyperlink Transmission Terminal Protocol",
      "Host Transfer Text Program"
    ],
    answer: 0,
    explanation: "HTTP stands for HyperText Transfer Protocol."
  },
  {
    id: 94,
    section: "Computer Awareness",
    q: "Which key on the keyboard is commonly used to refresh the active webpage in a browser?",
    options: ["F1", "F2", "F5", "F12"],
    answer: 2,
    explanation: "F5 refreshes/reloads the current window or browser tab."
  },
  {
    id: 95,
    section: "Computer Awareness",
    q: "1 Megabyte (MB) in binary computer storage equals how many Kilobytes (KB)?",
    options: ["100 KB", "512 KB", "1000 KB", "1024 KB"],
    answer: 3,
    explanation: "In binary storage units, 1 MB = 1024 KB."
  },
  {
    id: 96,
    section: "General Science",
    q: "Which vitamin is synthesized in the human skin upon exposure to sunlight?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
    answer: 3,
    explanation: "Ultraviolet-B rays from sunlight trigger Vitamin D synthesis in the skin."
  },
  {
    id: 97,
    section: "General Science",
    q: "What is the SI unit of electric current?",
    options: ["Volt", "Ohm", "Ampere", "Watt"],
    answer: 2,
    explanation: "Ampere (A) is the SI base unit of electric current."
  },
  {
    id: 98,
    section: "General Science",
    q: "Which gas is primarily responsible for the greenhouse effect and global warming?",
    options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"],
    answer: 2,
    explanation: "Carbon dioxide (CO2) is the primary anthropogenic greenhouse gas trapping heat in the atmosphere."
  },
  {
    id: 99,
    section: "General Knowledge",
    q: "Which famous pass connects the Kashmir Valley with the Ladakh region via the Srinagar–Leh highway?",
    options: ["Banihal Pass", "Zoji La", "Rohtang Pass", "Nathu La"],
    answer: 1,
    explanation: "Zoji La connects the Kashmir Valley (Sonamarg) with Drass/Kargil in Ladakh."
  },
  {
    id: 100,
    section: "General Knowledge",
    q: "Who is the ex-officio Chairman of the Rajya Sabha in India?",
    options: ["President of India", "Prime Minister of India", "Vice President of India", "Speaker of Lok Sabha"],
    answer: 2,
    explanation: "Under Article 64 of the Constitution, the Vice President of India is the ex-officio Chairman of the Rajya Sabha."
  }
];
