// ============================================================
//  MPG2026 – P08 Question Bank
//  End-of-Class Quiz – Noun Phrase: Nominalization, Adjective Order & Participial Modifiers
// ============================================================

const QUIZ_META = {
  courseID: "MPG2026",
  lessonID: "P08",
  quizID:   "MPG2026_P08",
  title:    "Modern Pronunciation and Grammar 2026",
  subtitle: "Noun Phrase Quiz – P08: Nominalization, Adjective Order & Participial Modifiers",
};

const SECTIONS = [
  { name: "Nominalization",               questions: [1,2,3,4,5] },
  { name: "Adjective Order",              questions: [6,7,8,9] },
  { name: "Participial Modifiers",        questions: [10,11,12,13,14] },
  { name: "Choose the Best Sentence",     questions: [15,16,17,18,19] },
  { name: "Find the Error",               questions: [20,21,22,23,24] },
  { name: "Word Order",                   questions: [25,26,27,28,29,30,31] },
  { name: "Transformation & Repackaging", questions: [32,33,34,35,36,37] },
  { name: "Dictation + Analysis",         questions: [38,39,40] },
];

const COMMENT_BANDS = [
  { min: 37, max: 40, comment: "Excellent. You have a strong command of English noun phrase structure." },
  { min: 29, max: 36, comment: "Good work. Your understanding of noun phrases is solid. Review nominalization and multi-word participial modifiers." },
  { min: 20, max: 28, comment: "Developing. Focus on the core rules: one-word modifiers come before the noun; phrases come after; verbs become nouns through clear patterns." },
  { min: 10, max: 19, comment: "Keep working. Review how to turn verbs and adjectives into nouns, how to order adjectives, and where to place participial modifiers." },
  { min:  0, max:  9, comment: "Work harder. Start with the basics: one-word modifier before the noun, phrase after the noun, and noun forms of verbs and adjectives." },
];
const CLOSING_NOTE = "A noun phrase is more than just a noun — it is a package of ideas. Learning to build precise, well-ordered noun phrases is one of the most important skills in both speaking and writing.";

const QUESTIONS = [

  // ── Section 1: Nominalization ────────────────────────────────

  {
    id: 1, section: 1, type: "mc",
    stem: "He is very kind to his students. His ___ is one of the reasons they respect him.",
    options: { A: "kind", B: "kindly", C: "kinded", D: "kindness" },
    correct: "D",
    explanation: "NOMINALIZATION = turning a word from another word class into a noun. The blank follows the possessive 'His' and requires a noun. 'Kind' is an adjective; 'kindly' is an adverb; 'kinded' is not a word. 'Kindness' is the correct noun form: adjective + -ness. Compare: 'He is kind' (adjective predicate) vs 'His kindness …' (noun phrase as subject). Other common patterns: beautiful → beauty, happy → happiness, important → importance.",
  },
  {
    id: 2, section: 1, type: "mc",
    stem: "The city grew very rapidly in the 1990s. The ___ of the city during that decade surprised many economists.",
    options: { A: "grew", B: "grown", C: "growing", D: "growth" },
    correct: "D",
    explanation: "The blank is the head of the noun phrase 'The ___ of the city.' It must be a NOUN. 'Grew' and 'grown' are verb forms. 'Growing' as a gerund would give 'The growing of the city' — unusual and informal in this structure. 'Growth' is the standard noun derived from 'grow' and the correct choice. Verb-to-noun conversions often change the word significantly: grow → growth, communicate → communication, decide → decision.",
  },
  {
    id: 3, section: 1, type: "mc",
    stem: "He studied abroad. Which sentence correctly uses a nominalized form as the grammatical subject?",
    options: {
      A: "He studied abroad changed his perspective on life.",
      B: "Studying abroad changed his perspective on life.",
      C: "He studying abroad changed his perspective on life.",
      D: "Studied abroad changed his perspective on life.",
    },
    correct: "B",
    explanation: "A GERUND PHRASE (*studying abroad*) can function as the grammatical subject of a sentence. Option A treats the full clause 'He studied abroad' as a subject, but a clause cannot directly replace a noun phrase as subject without a connector — this creates a run-on structure. Option C has two subjects ('He' and the implied subject of the main predicate) with no main verb for 'He.' Option D uses a past participle as a subject, which is not grammatical. Only B, using the gerund *studying*, correctly nominalizes the event and places it as the subject.",
  },
  {
    id: 4, section: 1, type: "mc",
    stem: "He is able to speak English. Which sentence correctly uses a noun form of this idea?",
    options: {
      A: "His ability to speak English is an asset.",
      B: "His able to speak English is an asset.",
      C: "His ably to speak English is an asset.",
      D: "His abling to speak English is an asset.",
    },
    correct: "A",
    explanation: "When we nominalize the idea of 'being able to speak English,' the standard noun form is *ability*. The pattern is: *ability + to-infinitive* → 'ability to speak English.' This noun phrase can then function as subject, object, or complement. 'Able' is an adjective; 'ably' is an adverb; 'abling' does not exist — none can be the head of a noun phrase following 'His.' RULE: *ability* takes a *to*-infinitive complement: *the ability to do something*.",
  },
  {
    id: 5, section: 1, type: "mc",
    stem: "The report described how the company expanded rapidly. The board was surprised by ___.",
    options: {
      A: "the company expanding rapid",
      B: "the company expanded rapidly",
      C: "the company's rapid expansion",
      D: "the fact the company expanding rapidly",
    },
    correct: "C",
    explanation: "After the preposition 'by,' a NOUN PHRASE is required — a clause cannot follow a preposition directly. Option B is a full clause — wrong here. Option A uses 'rapid' as an adverb (should be an adjective if modifying a noun) and reads informally. Option D is grammatically broken. Option C — *the company's rapid expansion* — is a correctly formed possessive noun phrase: possessive 's links the action to its subject; 'expanded' → 'expansion'; 'rapidly' → 'rapid.' This compact structure is preferred in formal and academic writing.",
  },

  // ── Section 2: Adjective Order ───────────────────────────────

  {
    id: 6, section: 2, type: "mc",
    stem: "She wanted to buy ___.",
    options: {
      A: "a nice new Italian car",
      B: "a Italian nice new car",
      C: "a new nice Italian car",
      D: "an Italian new nice car",
    },
    correct: "A",
    explanation: "The natural English order is OPINION → AGE → ORIGIN: *nice* (opinion — the speaker's feeling) → *new* (age — how old it is) → *Italian* (origin — where it comes from). Option B also has a grammar error: 'Italian' starts with a vowel sound, so it requires 'an,' but the problem is 'a Italian.' Each adjective gives a different type of information: nice = how the speaker feels, new = its age, Italian = its origin. The more subjective information comes first; the more objective information sits closer to the noun.",
  },
  {
    id: 7, section: 2, type: "mc",
    stem: "The architect designed ___.",
    options: {
      A: "a brick beautiful old house",
      B: "an old brick beautiful house",
      C: "a beautiful brick old house",
      D: "a beautiful old brick house",
    },
    correct: "D",
    explanation: "The order is OPINION → AGE → MATERIAL: *beautiful* (how it looks — the speaker's opinion) → *old* (its age) → *brick* (what it is made of — material). 'Beautiful' comes first because it expresses the speaker's subjective response. 'Old' comes next because age is more objective than opinion. 'Brick' comes last because material is the most permanent, fixed quality — it defines the fundamental nature of the object. Options A, B, and C all place *brick* or *old* before *beautiful*, violating the opinion-first principle.",
  },
  {
    id: 8, section: 2, type: "mc",
    stem: "Look at the three adjectives: comfortable, leather, old. In the phrase 'a ___ ___ ___ chair,' which description correctly identifies what type of information each adjective gives?",
    options: {
      A: "comfortable = what it is made of; old = its age; leather = how you feel about it",
      B: "comfortable = how you feel about it; old = its age; leather = what it is made of",
      C: "comfortable = its age; leather = how you feel about it; old = what it is made of",
      D: "comfortable = what it is made of; leather = its age; old = how you feel about it",
    },
    correct: "B",
    explanation: "*Comfortable* = the speaker's feeling or opinion about the chair. *Old* = the objective age of the chair. *Leather* = the material the chair is made of. The natural order is therefore: *a comfortable old leather chair* — opinion first, age second, material last. This is not a memorization rule: think about what each adjective is actually telling you. Feeling and opinion come first because they are most subjective; material comes last because it is the most objective and permanent quality of the object.",
  },
  {
    id: 9, section: 2, type: "mc",
    stem: "He is describing a piece of pottery from his collection. Which sentence uses the most natural adjective order?",
    options: {
      A: "He collected Japanese old beautiful pottery.",
      B: "He collected old beautiful Japanese pottery.",
      C: "He collected beautiful old Japanese pottery.",
      D: "He collected beautiful Japanese old pottery.",
    },
    correct: "C",
    explanation: "OPINION → AGE → ORIGIN: *beautiful* (opinion — the speaker's appreciation) → *old* (age — when it was made) → *Japanese* (origin — where it comes from). This order creates the most precise description: first we know it is *beautiful* (subjective feeling), then *old* (objective fact about age), then *Japanese* (classification by origin). Each adjective narrows the category further toward the noun. Placing *Japanese* or *old* before *beautiful* feels unnatural because it reverses the pattern from most subjective to most objective.",
  },

  // ── Section 3: Participial Modifiers ────────────────────────

  {
    id: 10, section: 3, type: "mc",
    stem: "A storm was approaching. It worried local residents. Choose the sentence that correctly uses a one-word participial modifier.",
    options: {
      A: "The approaching storm worried local residents.",
      B: "The storm approaching the coast worried local residents.",
      C: "The storm worried local residents approaching.",
      D: "Approaching the storm worried local residents.",
    },
    correct: "A",
    explanation: "A ONE-WORD participial modifier goes BEFORE the noun it modifies. 'Approaching' is a single word, so it comes directly before 'storm': *the approaching storm*. Option B places a longer phrase (*approaching the coast*) before the noun — a PHRASE must come AFTER the noun, not before. Option C places the modifier at the end of the sentence, far from the noun it modifies. Option D creates a different meaning — it sounds as if 'approaching the storm' describes what the residents did.",
  },
  {
    id: 11, section: 3, type: "mc",
    stem: "A professor teaches at Oxford University. She recently moved to another university. Choose the sentence that correctly uses a participial phrase.",
    options: {
      A: "The teaching at Oxford University professor moved to another university.",
      B: "The professor moved to another university teaching at Oxford University.",
      C: "Teaching at Oxford University the professor moved to another university.",
      D: "The professor teaching at Oxford University moved to another university.",
    },
    correct: "D",
    explanation: "A PARTICIPIAL PHRASE (more than one word) must come AFTER the noun it modifies. 'Teaching at Oxford University' is a phrase, so it follows 'the professor': *the professor teaching at Oxford University*. Option A wrongly places the phrase before 'professor' — only single-word modifiers can precede the noun. Option B places the phrase at the end of the sentence, where it describes the act of moving rather than identifying which professor. Option C creates a dangling modifier at the start of the sentence.",
  },
  {
    id: 12, section: 3, type: "mc",
    stem: "These two phrases describe the same company: (i) the growing company — (ii) the company expanding into Southeast Asia. Which rule explains the difference in word order?",
    options: {
      A: "A single participial word comes before the noun; a participial phrase comes after the noun.",
      B: "Present participles always come before the noun; past participles always come after.",
      C: "Short adjectives come before the noun; long adjectives come after, regardless of type.",
      D: "Participial modifiers always come after the noun in formal English.",
    },
    correct: "A",
    explanation: "The rule is about LENGTH, not tense: a SINGLE participial word goes BEFORE the noun (*the growing company*, *the approaching storm*, *the retired professor*). A PARTICIPIAL PHRASE — a participle with its own object, complement, or adjunct — goes AFTER the noun (*the company expanding into Southeast Asia*, *the professor teaching at Oxford*). Option B is wrong: past participles also appear after nouns when they form a phrase (*the article written by three researchers*). Option D is wrong: single-word participles always come BEFORE their noun.",
  },
  {
    id: 13, section: 3, type: "mc",
    stem: "Which sentence correctly places the past-participial phrase?",
    options: {
      A: "The written by three researchers article attracted international attention.",
      B: "The article attracted written by three researchers international attention.",
      C: "The article written by three researchers attracted international attention.",
      D: "Written by three researchers attracted the article international attention.",
    },
    correct: "C",
    explanation: "A past-participial phrase (*written by three researchers*) is a multi-word modifier — it follows the noun it modifies. 'The article' is the noun; 'written by three researchers' tells us about it, so it comes AFTER: *the article written by three researchers*. Option A wrongly places the phrase before the noun — phrases must always follow their noun. Option B places the phrase in the middle of the sentence, breaking the verb phrase. Option D uses 'written by three researchers' as if it were the verb of the sentence.",
  },
  {
    id: 14, section: 3, type: "mc",
    stem: "A building was damaged. It attracted photographers. Choose the sentence that correctly uses the single participial word as a modifier.",
    options: {
      A: "The building damaged attracted photographers.",
      B: "The damaged building attracted photographers.",
      C: "Damaged building the attracted photographers.",
      D: "The building attracted photographers damaged.",
    },
    correct: "B",
    explanation: "The single past participle 'damaged' goes BEFORE the noun it modifies: *the damaged building*. RULE: ONE WORD → BEFORE the noun. Option A places 'damaged' after 'building' without any complement — when a past participle stands alone after a noun with no following phrase, it is grammatically incomplete in this structure. Compare: if 'damaged' had a complement, the whole phrase would move after the noun: *the building damaged by the flood*. But when the participle is one word alone, it precedes the noun. Options C and D break basic sentence order.",
  },

  // ── Section 4: Choose the Best Sentence ─────────────────────

  {
    id: 15, section: 4, type: "mc",
    stem: "A customer is writing a hotel review. Which sentence sounds most natural?",
    options: {
      A: "I relaxed in a leather comfortable old armchair.",
      B: "I relaxed in an old comfortable leather armchair.",
      C: "I relaxed in a comfortable old leather armchair.",
      D: "I relaxed in an old leather comfortable armchair.",
    },
    correct: "C",
    explanation: "OPINION → AGE → MATERIAL: *comfortable* (how it feels — opinion) → *old* (its age) → *leather* (its material). Material adjectives sit closest to the noun because they describe the most fixed, defining quality of the object. Opinion adjectives come first because they express the speaker's subjective response. Option A places *leather* (material) first — wrong. Option B puts *old* before *comfortable*, reversing age and opinion. Option D places *leather* between age and opinion. Only C follows the correct sequence.",
  },
  {
    id: 16, section: 4, type: "mc",
    stem: "A travel writer is describing a village. Which sentence uses the most natural adjective order?",
    options: {
      A: "We visited a small ancient Greek village.",
      B: "We visited an ancient small Greek village.",
      C: "We visited a Greek ancient small village.",
      D: "We visited a small Greek ancient village.",
    },
    correct: "A",
    explanation: "SIZE → AGE → ORIGIN: *small* (size — a general physical description) → *ancient* (age) → *Greek* (origin — a classification adjective that defines what type of village it is). Size comes before age because it is a more general physical quality. Origin sits closest to the noun because classification adjectives define the category of the noun most specifically. Option B reverses size and age. Options C and D place 'Greek' (origin) before age or size — origin should sit close to the noun, not at the start.",
  },
  {
    id: 17, section: 4, type: "mc",
    stem: "A manager is writing an email about a project team. Which sentence is correct?",
    options: {
      A: "The preparing for the deadline team worked through the night.",
      B: "The preparing team for the deadline worked through the night.",
      C: "Preparing for the deadline was worked by the team through the night.",
      D: "The team preparing for the deadline worked through the night.",
    },
    correct: "D",
    explanation: "'Preparing for the deadline' is a participial PHRASE (more than one word), so it must come AFTER the noun it modifies — 'the team': *the team preparing for the deadline*. Option A wrongly places the phrase before 'team' — phrases cannot precede their noun. Option B splits the phrase by inserting 'team' inside it — the phrase must stay together. Option C is a passive construction with incorrect structure. RULE: participial phrase → always follow the noun.",
  },
  {
    id: 18, section: 4, type: "mc",
    stem: "A news article reports on a research paper. Which sentence correctly uses a participial phrase to modify a noun?",
    options: {
      A: "The published in three countries report changed the debate.",
      B: "The report published in three countries changed the debate.",
      C: "Published in three countries the report changed the debate.",
      D: "The report changed the published in three countries debate.",
    },
    correct: "B",
    explanation: "'Published in three countries' is a past-participial PHRASE — it must follow the noun it modifies. The noun is 'report,' so the phrase comes after it: *the report published in three countries*. Option A wrongly places the phrase before 'report' — phrases follow their noun. Option C creates a dangling modifier at the start of the sentence, which sounds as if the article published the report. Option D attaches the phrase to 'debate' instead of 'report,' completely changing the meaning.",
  },
  {
    id: 19, section: 4, type: "mc",
    stem: "A business analyst is writing a formal report. Which sentence uses the most appropriate nominalized form for written English?",
    options: {
      A: "The fact that the company expanded rapidly impressed investors.",
      B: "The company expanding rapidly impressed investors.",
      C: "The company's rapid expansion impressed investors.",
      D: "That the company expanded rapidly impressed investors.",
    },
    correct: "C",
    explanation: "All four options are grammatically possible, but they represent different levels of nominalization. Option C — *the company's rapid expansion* — is the most condensed: the whole idea is packed into a three-word noun phrase using possessive + noun. Options A and D use noun clauses ('the fact that...' / 'that...') — grammatically correct but wordy. Option B uses a gerund construction that sounds more informal. In reports and academic writing, compact possessive noun phrases are the preferred style because they are precise and clean.",
  },

  // ── Section 5: Find the Error ────────────────────────────────

  {
    id: 20, section: 5, type: "mc",
    stem: "One of these sentences has an error. Which sentence is correct?",
    options: {
      A: "Communicate effectively is essential in every workplace.",
      B: "Communication effectively is essential in every workplace.",
      C: "Communicating effectively is essential in every workplace.",
      D: "Communicated effectively is essential in every workplace.",
    },
    correct: "C",
    explanation: "The subject of a sentence must be a NOUN or noun phrase — not a bare verb. Option A (*Communicate*) is the base verb form — it cannot be the subject. Option D (*Communicated*) is the past tense — also a verb. Option B (*Communication effectively*) uses the noun 'communication,' but a noun cannot be directly modified by an adverb (*effectively*). Option C uses a GERUND PHRASE (*Communicating effectively*): gerunds are verb-noun hybrids that can take an adverb within their phrase and correctly function as subjects.",
  },
  {
    id: 21, section: 5, type: "mc",
    stem: "One of these sentences has an error. Which sentence is correct?",
    options: {
      A: "She wore a beautiful old cotton dress.",
      B: "She wore a cotton beautiful old dress.",
      C: "She wore an old cotton beautiful dress.",
      D: "She wore a cotton old beautiful dress.",
    },
    correct: "A",
    explanation: "OPINION → AGE → MATERIAL: *beautiful* (opinion — how it looks) → *old* (age) → *cotton* (material — what it is made of). Material adjectives sit closest to the noun because they describe the most fundamental, fixed quality of the object. Options B, C, and D all place *cotton* (material) before the opinion or age adjectives, violating the principle that more objective adjectives sit closer to the noun. Only A follows the correct sequence: *beautiful old cotton dress*.",
  },
  {
    id: 22, section: 5, type: "mc",
    stem: "One of these sentences has an error. Which sentence is correct?",
    options: {
      A: "He has a black small dog.",
      B: "He has a small black dog.",
      C: "He has a black dog small.",
      D: "He has a small dog black.",
    },
    correct: "B",
    explanation: "SIZE comes before COLOR in English adjective order: *small* (size) → *black* (color). Option A (*black small*) reverses this — placing color before size sounds unnatural. Options C and D place one adjective after the noun, separated from it: simple modifier adjectives in English must precede the noun they modify. Only B correctly orders the adjectives: *a small black dog*.",
  },
  {
    id: 23, section: 5, type: "mc",
    stem: "One of these sentences has an error. Which sentence is correct?",
    options: {
      A: "The teaching at Oxford University professor gave a lecture.",
      B: "The professor gave a lecture teaching at Oxford University.",
      C: "The professor teaching at Oxford University gave a lecture.",
      D: "The at Oxford University teaching professor gave a lecture.",
    },
    correct: "C",
    explanation: "'Teaching at Oxford University' is a participial PHRASE (more than one word). Phrases must follow the noun they modify: *the professor teaching at Oxford University*. Option A wrongly places the entire phrase before 'professor' — only single-word participles can precede the noun. Option B places the phrase at the end of the sentence, where it describes the act of giving the lecture rather than identifying which professor. Option D splits the phrase, inserting the prepositional phrase in the wrong position.",
  },
  {
    id: 24, section: 5, type: "mc",
    stem: "One of these sentences has an error. Which sentence is correct?",
    options: {
      A: "The occupied by local artists building attracted photographers.",
      B: "The building occupied by local artists attracted photographers.",
      C: "The building attracted occupied by local artists photographers.",
      D: "The occupied building by local artists attracted photographers.",
    },
    correct: "B",
    explanation: "'Occupied by local artists' is a past-participial PHRASE (more than one word). Phrases must FOLLOW the noun they modify: *the building occupied by local artists*. Option A wrongly places the entire phrase before 'building.' Option C places the phrase after the verb, away from its noun — the meaning becomes unclear. Option D splits the phrase: 'occupied building' then 'by local artists' — the participial phrase must stay together and come directly after the noun.",
  },

  // ── Section 6: Word Order ────────────────────────────────────

  {
    id: 25, section: 6, type: "dragdrop",
    instruction: "Arrange the words to make a correct English sentence.",
    blocks:  ["His", "ability", "to", "speak", "English", "helped", "him", "get", "the", "job"],
    correct: ["His", "ability", "to", "speak", "English", "helped", "him", "get", "the", "job"],
  },
  {
    id: 26, section: 6, type: "dragdrop",
    instruction: "Arrange the words to make a correct English sentence.",
    blocks:  ["The", "city's", "rapid", "growth", "attracted", "new", "investors"],
    correct: ["The", "city's", "rapid", "growth", "attracted", "new", "investors"],
  },
  {
    id: 27, section: 6, type: "dragdrop",
    instruction: "Arrange the words to make a correct English sentence.",
    blocks:  ["Studying", "abroad", "changed", "her", "perspective", "completely"],
    correct: ["Studying", "abroad", "changed", "her", "perspective", "completely"],
  },
  {
    id: 28, section: 6, type: "dragdrop",
    instruction: "Arrange the words to make a correct English sentence.",
    blocks:  ["She", "lived", "in", "a", "beautiful", "old", "Japanese", "house"],
    correct: ["She", "lived", "in", "a", "beautiful", "old", "Japanese", "house"],
  },
  {
    id: 29, section: 6, type: "dragdrop",
    instruction: "Arrange the words to make a correct English sentence.",
    fixedStart: ["He"],
    blocks:  ["bought", "a", "beautiful", "old", "brick", "house"],
    correct: ["He", "bought", "a", "beautiful", "old", "brick", "house"],
  },
  {
    id: 30, section: 6, type: "dragdrop",
    instruction: "Arrange the words to make a correct English sentence.",
    blocks:  ["The", "retired", "professor", "moved", "to", "another", "university"],
    correct: ["The", "retired", "professor", "moved", "to", "another", "university"],
  },
  {
    id: 31, section: 6, type: "dragdrop",
    instruction: "Arrange the words to make a correct English sentence.",
    blocks:  ["The", "article", "written", "by", "three", "researchers", "attracted", "international", "attention"],
    correct: ["The", "article", "written", "by", "three", "researchers", "attracted", "international", "attention"],
  },

  // ── Section 7: Transformation & Repackaging ─────────────────

  {
    id: 32, section: 7, type: "mc",
    stem: "The city grew rapidly. Choose the sentence that correctly transforms this idea into a noun phrase used as the subject.",
    options: {
      A: "The city grew rapidly was remarkable.",
      B: "The rapid growing of the city was remarkable.",
      C: "The city rapidly grew was remarkable.",
      D: "The city's rapid growth was remarkable.",
    },
    correct: "D",
    explanation: "To nominalize 'The city grew rapidly,' convert the verb 'grew' to its noun form 'growth,' and use the possessive to show which city: *the city's rapid growth*. The adverb 'rapidly' becomes the adjective 'rapid.' This compact noun phrase then serves as the subject of a new sentence. Options A and C use the full clause as a subject without a connector — this is not grammatical. Option B uses 'growing of' — unusual; 'growth' is the correct noun form of 'grow,' not 'growing.'",
  },
  {
    id: 33, section: 7, type: "mc",
    stem: "The company expanded rapidly. Three sentences below express this as a noun phrase. Which is the most compact and appropriate for a formal business report?",
    options: {
      A: "The fact that the company expanded rapidly impressed investors.",
      B: "The company expanding rapidly impressed investors.",
      C: "That the company expanded rapidly impressed investors.",
      D: "The company's rapid expansion impressed investors.",
    },
    correct: "D",
    explanation: "All four options are grammatically possible, but they represent different levels of nominalization. Option D — *the company's rapid expansion* — is the most condensed: three words replace an entire clause. Options A and C use noun clauses ('the fact that...' / 'that...') — correct but wordy. Option B uses a gerund construction that sounds more informal. In formal business and academic writing, the possessive nominalization is the preferred style because it is compact, precise, and reads cleanly as a noun phrase.",
  },
  {
    id: 34, section: 7, type: "mc",
    stem: "He studied abroad. It changed his outlook on the world. Choose the sentence that most naturally combines these two ideas using a nominalized subject.",
    options: {
      A: "His study abroad experience changed his outlook on the world.",
      B: "Studying abroad it changed his outlook on the world.",
      C: "He studying abroad changed his outlook on the world.",
      D: "Studying abroad it were changed his outlook on the world.",
    },
    correct: "A",
    explanation: "To combine these sentences, the event ('he studied abroad') must become a noun phrase serving as the subject of 'changed his outlook.' Option A — *his study abroad experience* — captures all the key information: it was his experience, it was abroad, it was a study. Option B uses a gerund but then adds 'it' as a second subject — this creates a double subject, which is wrong. Option C uses 'He' + a participle but provides no main verb for 'He.' Option D has the same double-subject error as B, plus wrong verb agreement.",
  },
  {
    id: 35, section: 7, type: "mc",
    stem: "A house has these qualities: it is old, it is Japanese, it is made of brick, and it is beautiful. Choose the sentence with the most naturally ordered noun phrase.",
    options: {
      A: "They demolished a Japanese old brick beautiful house.",
      B: "They demolished a beautiful old Japanese brick house.",
      C: "They demolished a brick beautiful Japanese old house.",
      D: "They demolished an old beautiful brick Japanese house.",
    },
    correct: "B",
    explanation: "With four adjectives, the order OPINION → AGE → ORIGIN → MATERIAL applies: *beautiful* (opinion — your feeling) → *old* (age — when it was built) → *Japanese* (origin — where it comes from) → *brick* (material — what it is made of). Material sits closest to the noun because it describes the most fundamental physical property. Origin comes before material because it classifies the style. Age comes before origin. Opinion comes first because it is purely subjective. Options A, C, and D all violate this order.",
  },
  {
    id: 36, section: 7, type: "mc",
    stem: "A professor had retired from her university. She gave an important lecture. Choose the sentence that correctly combines these ideas using a one-word participial modifier.",
    options: {
      A: "The retired professor gave an important lecture.",
      B: "The professor gave an important lecture retired.",
      C: "The professor retired gave an important lecture.",
      D: "Retired gave an important lecture the professor.",
    },
    correct: "A",
    explanation: "To combine these sentences using a participial modifier, 'retired' describes 'professor.' Since *retired* is a SINGLE WORD, it goes BEFORE the noun: *the retired professor*. This follows the same pattern as *the approaching storm*, *the missing document*, *the published article*. Option B places 'retired' at the end, away from the noun it modifies. Option C places it after 'professor' without a phrase complement — this is incomplete in this context. Option D creates an ungrammatical word order.",
  },
  {
    id: 37, section: 7, type: "mc",
    stem: "The bridge was damaged by the flood. It blocked traffic for several days. Choose the sentence that correctly combines these ideas using a participial phrase.",
    options: {
      A: "The damaged by the flood bridge blocked traffic for several days.",
      B: "The bridge blocked traffic damaged by the flood for several days.",
      C: "The bridge damaged by the flood blocked traffic for several days.",
      D: "Damaged the bridge by the flood blocked traffic for several days.",
    },
    correct: "C",
    explanation: "'Damaged by the flood' is a participial PHRASE (more than one word) — it must come AFTER the noun it modifies: *the bridge damaged by the flood*. Option A places the entire phrase before 'bridge' — phrases cannot precede the noun. Option B detaches the phrase from 'bridge' and places it after the verb, creating ambiguity — it appears to modify the blocking rather than the bridge. Option D incorrectly uses 'damaged' as the main verb of the sentence. STRUCTURE: [the + NOUN + PARTICIPIAL PHRASE] + [rest of sentence].",
  },

  // ── Section 8: Dictation + Analysis ─────────────────────────

  {
    id: 38, section: 8, type: "dictation_analysis",
    audio: "audio/p08_q38.mp3",
    correct: "The company's rapid expansion surprised investors.",
    analysisQuestion: "Why is <em>expansion</em> used — not <em>expanded</em>?",
    options: {
      A: "Because 'expansion' is a noun and can be the head of the subject noun phrase",
      B: "Because 'expanded' is the wrong tense for this sentence",
      C: "Because 'expansion' sounds more formal than 'expanded'",
    },
    correctAnalysis: "A",
    explanation: "NOMINALIZATION: the subject of a sentence must be a noun or noun phrase, not a verb. 'The company's rapid expansion' is the subject — *expansion* (a noun) is its head. 'Expanded' is a past-tense verb; it cannot be the head of a noun phrase. When we nominalize 'the company expanded rapidly,' the verb 'expanded' becomes the noun 'expansion,' and the adverb 'rapidly' becomes the adjective 'rapid.' This transforms the whole event into a compact, portable noun phrase that can serve as subject, object, or complement.",
    note: "NOMINALIZATION: verb → noun; adverb → adjective. 'Expanded rapidly' → 'rapid expansion.' The subject position always requires a noun.",
  },
  {
    id: 39, section: 8, type: "dictation_analysis",
    audio: "audio/p08_q39.mp3",
    correct: "She lived in a beautiful old Japanese house.",
    analysisQuestion: "Why does <em>beautiful</em> come before <em>old</em> and <em>Japanese</em>?",
    options: {
      A: "Because 'beautiful' is a longer word, and longer adjectives always come first in English",
      B: "Because 'beautiful' expresses the speaker's personal feeling, and opinion adjectives come before age and origin adjectives",
      C: "Because adjectives describing appearance always come before adjectives of nationality",
    },
    correctAnalysis: "B",
    explanation: "Adjective order reflects the TYPE of information each adjective gives. *Beautiful* = the speaker's personal opinion or feeling. *Old* = the age of the house — a more objective fact. *Japanese* = its origin — a classification. OPINION adjectives come FIRST because they represent the most subjective response. Age and origin follow because they are progressively more objective. Ask yourself: what information is each adjective giving — feeling, age, origin, or material? Order them from most subjective to most objective.",
    note: "Opinion → Age → Origin: beautiful (feeling) → old (age) → Japanese (origin). Adjective order reflects the type of information each adjective gives.",
  },
  {
    id: 40, section: 8, type: "dictation_analysis",
    audio: "audio/p08_q40.mp3",
    correct: "The students preparing for the presentation filled the classroom.",
    analysisQuestion: "Why does <em>preparing for the presentation</em> come after — not before — the noun <em>students</em>?",
    options: {
      A: "Because participial modifiers always come after the noun in English",
      B: "Because present participles always come after the noun, while past participles come before",
      C: "Because 'preparing for the presentation' is a phrase — more than one word — and phrases must follow the noun they modify",
    },
    correctAnalysis: "C",
    explanation: "The rule is about LENGTH, not tense. A SINGLE participial word goes BEFORE the noun: *the preparing students* would be correct if 'preparing' stood alone. A PARTICIPIAL PHRASE — a participle plus its own complement or adjunct — goes AFTER the noun. 'Preparing for the presentation' has four words — it is a phrase — so it follows 'students.' Option A is wrong: single-word participles come BEFORE the noun. Option B is wrong: past participles also form phrases that follow the noun (*the article written by three researchers*).",
    note: "ONE WORD → BEFORE the noun. PHRASE (two or more words) → AFTER the noun. This applies to both present and past participles.",
  },

];
