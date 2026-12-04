(function () {
  const levels = {
    easy: { label: "Easy", seconds: 60, index: 0 },
    medium: { label: "Medium", seconds: 45, index: 1 },
    hard: { label: "Hard", seconds: 30, index: 2 }
  };

  const grades = {
    KG1: {
      label: "KG 1",
      vocabulary: [
        ["Which word names a pet?", ["cat", "sun", "red"], "cat"],
        ["Which word names something you can eat?", ["apple", "chair", "shoe"], "apple"],
        ["Which word means very big?", ["big", "up", "run"], "big"]
      ],
      reading: {
        passage: "Mia has a red ball. She rolls it to Ben. Ben laughs and rolls it back.",
        questions: [
          ["What color is Mia's ball?", ["red", "blue", "green"], "red"],
          ["What does Mia roll?", ["a ball", "a book", "a cup"], "a ball"],
          ["How do Mia and Ben play?", ["They roll the ball to each other.", "They hide the ball.", "They paint the ball."], "They roll the ball to each other."]
        ]
      },
      grammar: [
        ["Choose the word: I ___ happy.", ["am", "is", "are"], "am"],
        ["Choose the word: Two cats ___ here.", ["are", "is", "am"], "are"],
        ["Choose the describing word: The ___ sun shines.", ["bright", "jump", "under"], "bright"]
      ],
      writing: [
        "Draw or write about a favorite toy. Add its name.",
        "Write two words that describe a friend or family member.",
        "Write a sentence about what you and a friend like to do."
      ]
    },
    KG2: {
      label: "KG 2",
      vocabulary: [
        ["Which word names a place to learn?", ["school", "banana", "sleep"], "school"],
        ["Which word means the opposite of happy?", ["sad", "glad", "kind"], "sad"],
        ["Which word describes how a turtle moves?", ["slowly", "blue", "lunch"], "slowly"]
      ],
      reading: {
        passage: "Omar plants a seed in a small pot. He gives it water and puts it by the sunny window. Soon, a green shoot appears.",
        questions: [
          ["What does Omar plant?", ["a seed", "a flower", "a tree"], "a seed"],
          ["Where does Omar put the pot?", ["by a sunny window", "under his bed", "outside the door"], "by a sunny window"],
          ["What helps the seed grow?", ["water and sunshine", "sand and a toy", "paper and glue"], "water and sunshine"]
        ]
      },
      grammar: [
        ["Choose the correct word: She ___ a kite.", ["has", "have", "having"], "has"],
        ["Choose the plural: one box, two ___.", ["boxes", "boxs", "box"], "boxes"],
        ["Choose the complete sentence.", ["The birds are singing.", "Birds singing the.", "Are birds the singing."], "The birds are singing."]
      ],
      writing: [
        "Write one sentence about a plant or animal you like.",
        "Describe a place you enjoy. Tell what you see there.",
        "Write three sentences explaining how to care for a plant."
      ]
    },
    KG3: {
      label: "KG 3",
      vocabulary: [
        ["Which word means to look carefully?", ["notice", "whisper", "carry"], "notice"],
        ["Which word means the opposite of empty?", ["full", "quiet", "early"], "full"],
        ["Which word describes a sound that is easy to hear?", ["loud", "softly", "near"], "loud"]
      ],
      reading: {
        passage: "Lina hears a tiny chirp near the garden gate. She finds a young bird beside a bush. Lina calls her teacher, who helps the bird return to its nest.",
        questions: [
          ["What does Lina hear?", ["a tiny chirp", "a loud bell", "a dog barking"], "a tiny chirp"],
          ["Where is the bird?", ["beside a bush", "in a classroom", "under a table"], "beside a bush"],
          ["Who helps the bird get back to its nest?", ["Lina's teacher", "a neighbor", "Lina's brother"], "Lina's teacher"]
        ]
      },
      grammar: [
        ["Choose the correct word: The bird ___ in the nest.", ["sits", "sit", "sitting"], "sits"],
        ["Choose the correct pronoun: ___ are ready to read.", ["We", "Us", "Our"], "We"],
        ["Choose the sentence with correct punctuation.", ["Where is the nest?", "Where is the nest.", "where is the nest?"], "Where is the nest?"]
      ],
      writing: [
        "Write a sentence about something you noticed outside.",
        "Describe an animal using two describing words.",
        "Write a short beginning, middle, and ending for a story about a bird."
      ]
    },
    "Grade 1": {
      label: "Grade 1",
      vocabulary: [
        ["Which word names a person who helps sick people?", ["doctor", "farmer", "artist"], "doctor"],
        ["Which word means a quick look?", ["glance", "garden", "gentle"], "glance"],
        ["Which word means to make something better?", ["improve", "borrow", "follow"], "improve"]
      ],
      reading: {
        passage: "Jayden visits the library after school. He chooses a book about sea turtles and reads at a quiet table. Before leaving, he returns the book to the desk.",
        questions: [
          ["Where does Jayden go after school?", ["the library", "the park", "the shop"], "the library"],
          ["What is his book about?", ["sea turtles", "trains", "space"], "sea turtles"],
          ["What does Jayden do before leaving?", ["returns the book", "takes a nap", "feeds a turtle"], "returns the book"]
        ]
      },
      grammar: [
        ["Choose the correct verb: The puppy ___ in the yard.", ["plays", "play", "playing"], "plays"],
        ["Choose the plural of child.", ["children", "childs", "childes"], "children"],
        ["Choose the sentence with the correct capital letter.", ["My sister likes music.", "my sister likes music.", "My Sister likes music."], "My sister likes music."]
      ],
      writing: [
        "Write two sentences about a book you enjoy.",
        "Describe a helpful person using three details.",
        "Write a short story about finding an unusual shell. Include a beginning, middle, and ending."
      ]
    },
    "Grade 2": {
      label: "Grade 2",
      vocabulary: [
        ["Which word means to look forward to something?", ["anticipate", "scatter", "repair"], "anticipate"],
        ["Which word means to put things in order?", ["arrange", "wonder", "escape"], "arrange"],
        ["Which word means careful and paying attention?", ["alert", "ordinary", "distant"], "alert"]
      ],
      reading: {
        passage: "Every Saturday, Noura helps at the neighborhood garden. She loosens the soil, waters the seedlings, and pulls small weeds. By summer, the garden is full of tomatoes and herbs.",
        questions: [
          ["When does Noura help in the garden?", ["Every Saturday", "Every Monday", "Only in summer"], "Every Saturday"],
          ["What does she pull from the soil?", ["small weeds", "tomatoes", "large stones"], "small weeds"],
          ["What can you infer about Noura?", ["She is helpful and patient.", "She dislikes plants.", "She visits once a year."], "She is helpful and patient."]
        ]
      },
      grammar: [
        ["Choose the past-tense verb: Yesterday, we ___ a model.", ["built", "build", "building"], "built"],
        ["Choose the correct word: The book is ___ the table.", ["on", "quickly", "bright"], "on"],
        ["Choose the sentence with correct subject-verb agreement.", ["The children walk home.", "The children walks home.", "The children walking home."], "The children walk home."]
      ],
      writing: [
        "Write a note inviting a friend to play. Include the day and activity.",
        "Describe how to care for a garden plant in three steps.",
        "Write a paragraph about a time you helped someone and how it felt."
      ]
    },
    "Grade 3": {
      label: "Grade 3",
      vocabulary: [
        ["Which word means to examine something closely?", ["inspect", "celebrate", "wander"], "inspect"],
        ["Which word means to make or create something?", ["produce", "protect", "predict"], "produce"],
        ["Which word means a result or effect?", ["consequence", "conversation", "collection"], "consequence"]
      ],
      reading: {
        passage: "When the town's old clock stopped, Amira's grandfather opened its wooden case. He showed her the tiny gears and explained how each one moved the next. Together they cleaned the clock, and its hands began ticking again.",
        questions: [
          ["Why did Amira's grandfather open the clock?", ["It had stopped.", "It was new.", "It was too loud."], "It had stopped."],
          ["What did he show Amira inside?", ["tiny gears", "a map", "a battery"], "tiny gears"],
          ["Which detail best shows they solved the problem together?", ["They cleaned the clock and it ticked again.", "They looked at the town.", "They closed the wooden case."], "They cleaned the clock and it ticked again."]
        ]
      },
      grammar: [
        ["Choose the correct verb: The team ___ the final game yesterday.", ["won", "win", "winning"], "won"],
        ["Choose the correct conjunction: I wore a coat ___ it was cold.", ["because", "but", "or"], "because"],
        ["Choose the sentence with correct punctuation.", ["After lunch, we visited the museum.", "After lunch we visited, the museum.", "After, lunch we visited the museum."], "After lunch, we visited the museum."]
      ],
      writing: [
        "Write a paragraph describing a place where you feel comfortable.",
        "Explain how to solve a small everyday problem, using sequence words.",
        "Write a story about repairing something important. Include dialogue and a clear ending."
      ]
    },
    "Grade 4": {
      label: "Grade 4",
      vocabulary: [
        ["Which word means to explain the meaning of something?", ["interpret", "measure", "combine"], "interpret"],
        ["Which word means lasting for a short time?", ["temporary", "ancient", "accurate"], "temporary"],
        ["Which word means to support an idea with facts?", ["justify", "discover", "replace"], "justify"]
      ],
      reading: {
        passage: "A city rooftop can become a useful garden. Containers hold soil where vegetables grow, while nearby buildings block some wind. Rooftop gardens can provide fresh food and give insects a small habitat, though gardeners must plan for water and safe access.",
        questions: [
          ["What is one benefit of a rooftop garden?", ["It can provide fresh food.", "It removes all city buildings.", "It needs no planning."], "It can provide fresh food."],
          ["Why might nearby buildings help the garden?", ["They block some wind.", "They provide more soil.", "They water the plants."], "They block some wind."],
          ["Which challenge does the passage mention?", ["Planning for water and safe access", "Finding enough sunlight at night", "Keeping buildings warm"], "Planning for water and safe access"]
        ]
      },
      grammar: [
        ["Choose the correct verb: Each of the seedlings ___ sunlight.", ["needs", "need", "needing"], "needs"],
        ["Choose the correct pronoun: The team finished ___ project.", ["its", "their", "they"], "its"],
        ["Choose the sentence with a correctly punctuated quotation.", ["Maya said, “The garden is growing.”", "Maya said “The garden is growing”.", "Maya said, “The garden is growing”."], "Maya said, “The garden is growing.”"]
      ],
      writing: [
        "Write a paragraph explaining the benefits of a school garden.",
        "Describe a problem in your community and suggest one practical solution.",
        "Write an opinion paragraph about whether every school should have a garden. Support it with reasons."
      ]
    },
    "Grade 5": {
      label: "Grade 5",
      vocabulary: [
        ["Which word means to make something more effective?", ["enhance", "observe", "reduce"], "enhance"],
        ["Which word means based on evidence rather than guesses?", ["reliable", "fragile", "distant"], "reliable"],
        ["Which word means to bring people or ideas together?", ["unite", "divide", "delay"], "unite"]
      ],
      reading: {
        passage: "Mangrove forests grow where rivers meet the sea. Their tangled roots slow waves and create sheltered places for young fish. Although these forests protect coastlines, clearing them for construction can leave nearby communities more exposed to storms.",
        questions: [
          ["Where do mangroves grow?", ["Where rivers meet the sea", "On dry mountain tops", "Far from any water"], "Where rivers meet the sea"],
          ["How do mangrove roots help young fish?", ["They create sheltered places.", "They carry fish to rivers.", "They make the sea warmer."], "They create sheltered places."],
          ["What can be inferred about clearing mangroves?", ["It may increase storm risks for communities.", "It always improves fishing.", "It stops all waves."], "It may increase storm risks for communities."]
        ]
      },
      grammar: [
        ["Choose the correct verb: Neither of the routes ___ safe after dark.", ["is", "are", "were"], "is"],
        ["Choose the correct word: The students ___ finished their posters.", ["have", "has", "having"], "have"],
        ["Choose the sentence with a correctly placed comma.", ["After the storm, the river rose.", "After, the storm the river rose.", "After the storm the, river rose."], "After the storm, the river rose."]
      ],
      writing: [
        "Write a short explanation of how mangroves protect coastlines.",
        "Write a paragraph comparing two places where people learn.",
        "Write a persuasive letter asking your community to protect a local habitat. Include evidence and a clear request."
      ]
    },
    "Grade 6": {
      label: "Grade 6",
      vocabulary: [
        ["Which word means to reach a conclusion from evidence?", ["deduce", "announce", "translate"], "deduce"],
        ["Which word means able to recover after difficulty?", ["resilient", "cautious", "visible"], "resilient"],
        ["Which word means a difference that can be clearly noticed?", ["contrast", "pattern", "method"], "contrast"]
      ],
      reading: {
        passage: "When a school replaced disposable lunch trays with washable ones, waste fell sharply. The change required more water and staff time for cleaning, so the school tracked both waste and water use. After adjusting the washing schedule, it kept most of the waste reduction without a large rise in water use.",
        questions: [
          ["What was the main result of replacing the trays?", ["Waste fell sharply.", "The school stopped serving lunch.", "Water use disappeared."], "Waste fell sharply."],
          ["Why did the school track water use?", ["Washing trays introduced a new resource cost.", "Students requested more trays.", "The school wanted to measure food waste only."], "Washing trays introduced a new resource cost."],
          ["Which statement best summarizes the passage?", ["The school adjusted a reuse program after measuring its trade-offs.", "Reusable trays never require planning.", "The school chose the option that used the most water."], "The school adjusted a reuse program after measuring its trade-offs."]
        ]
      },
      grammar: [
        ["Choose the correct verb: I ___ a new school bag.", ["have", "has", "having"], "have"],
        ["Choose the correct question: ___ your sister have a pet?", ["Do", "Does", "Has"], "Does"],
        ["Choose the correct negative sentence.", ["He doesn't have a blue notebook.", "He don't have a blue notebook.", "He doesn't has a blue notebook."], "He doesn't have a blue notebook."]
      ],
      writing: [
        "Summarize the passage in two sentences without adding an opinion.",
        "Compare two ways a school could reduce waste. Use a transition to show contrast.",
        "Write an evidence-based recommendation for reducing waste at school. Address one possible drawback."
      ]
    },
    "Grade 7": {
      label: "Grade 7",
      vocabulary: [
        ["Which word means to make a claim seem less convincing?", ["undermine", "preserve", "clarify"], "undermine"],
        ["Which word means a careful examination of evidence?", ["scrutiny", "permission", "departure"], "scrutiny"],
        ["Which word means existing in name but not in practical effect?", ["nominal", "precise", "abundant"], "nominal"]
      ],
      reading: {
        passage: "A town pilot-tested a later bus route for students. Attendance improved on the route, but the trial lasted only one term and involved two schools. Officials called the results promising, while noting that weather, family schedules, and the small sample may also have influenced attendance.",
        questions: [
          ["What changed during the pilot?", ["A later bus route was tested.", "All schools changed their start time.", "The town removed student buses."], "A later bus route was tested."],
          ["Why are the results not conclusive?", ["The trial was limited in length and scope.", "No attendance was recorded.", "The route served the entire town for years."], "The trial was limited in length and scope."],
          ["What is the author's tone toward the results?", ["Cautiously positive", "Completely dismissive", "Certain that one factor caused the change"], "Cautiously positive"]
        ]
      },
      grammar: [
        ["Choose the correct verb: Neither the coach nor the players ___ ready.", ["were", "was", "is"], "were"],
        ["Choose the clearest revision: Because the trial was brief, ___.", ["the results should be interpreted cautiously.", "officials interpreted the results cautiously because.", "cautiously the results."], "the results should be interpreted cautiously."],
        ["Choose the correctly punctuated sentence.", ["The route, which serves two schools, was tested for a term.", "The route which serves two schools was tested, for a term.", "The route, which serves two schools was tested for a term."], "The route, which serves two schools, was tested for a term."]
      ],
      writing: [
        "Write a neutral summary of the bus-route trial in three sentences.",
        "Explain one strength and one limitation of the evidence in the passage.",
        "Write a claim about the pilot program, support it with evidence, and acknowledge a limitation."
      ]
    },
    "Grade 8": {
      label: "Grade 8",
      vocabulary: [
        ["Which word means to examine an idea by considering its parts?", ["analyze", "imitate", "postpone"], "analyze"],
        ["Which word means fair and not influenced by personal interests?", ["impartial", "reluctant", "temporary"], "impartial"],
        ["Which word means to make a statement more qualified or less absolute?", ["temper", "confirm", "expand"], "temper"]
      ],
      reading: {
        passage: "A community archive began collecting oral histories from longtime residents. Recordings preserve details that official documents may omit, such as how a neighborhood changed after a factory closed. Because memories can differ, archivists compare accounts with photographs, newspapers, and public records rather than treating any single recollection as complete.",
        questions: [
          ["What can oral histories preserve?", ["Personal details missing from some official documents", "Only dates from public records", "A single agreed version of every event"], "Personal details missing from some official documents"],
          ["Why do archivists compare several sources?", ["Memories can differ and need context.", "Photographs cannot show neighborhoods.", "Public records are always incorrect."], "Memories can differ and need context."],
          ["Which idea is implied by the passage?", ["Oral histories are valuable, but should be interpreted alongside other evidence.", "Personal memories should replace every archive.", "Different accounts make history impossible to study."], "Oral histories are valuable, but should be interpreted alongside other evidence."]
        ]
      },
      grammar: [
        ["Choose the correct verb: The collection of recordings ___ growing.", ["is", "are", "were"], "is"],
        ["Choose the clearest revision: The account was useful. It needed corroboration.", ["Although useful, the account needed corroboration.", "The account was useful, it needed corroboration.", "Useful the account needed corroboration."], "Although useful, the account needed corroboration."],
        ["Choose the sentence with correct parallel structure.", ["Archivists collect, compare, and preserve accounts.", "Archivists collect, comparing, and accounts are preserved.", "Archivists are collecting, comparison, and preserve accounts."], "Archivists collect, compare, and preserve accounts."]
      ],
      writing: [
        "Explain how two sources could help verify a memory.",
        "Compare the value and limitation of personal accounts and official records.",
        "Write an analytical paragraph explaining how archives can preserve history while requiring careful interpretation."
      ]
    },
    "Grade 9": {
      label: "Grade 9",
      vocabulary: [
        ["Which word means to assess the quality or significance of something?", ["evaluate", "illustrate", "resemble"], "evaluate"],
        ["Which word means supported by relevant, trustworthy evidence?", ["substantiated", "incidental", "ambiguous"], "substantiated"],
        ["Which word means to reduce the force of a claim by recognizing an exception?", ["qualify", "amplify", "restate"], "qualify"]
      ],
      reading: {
        passage: "Cities increasingly use heat maps to identify neighborhoods with high summer temperatures. Tree cover and pavement are often associated with these patterns, but maps alone cannot explain residents' experiences or determine which intervention will work best. Some planners combine temperature readings with local interviews and trial projects, then compare results before expanding a program.",
        questions: [
          ["What can heat maps help cities identify?", ["Neighborhoods with high summer temperatures", "The exact cause of every illness", "Which residents will move"], "Neighborhoods with high summer temperatures"],
          ["Why are maps alone insufficient?", ["They do not capture all local experiences or test solutions.", "They cannot display temperature.", "They contain no information about place."], "They do not capture all local experiences or test solutions."],
          ["Which approach does the passage support?", ["Combine data, community input, and trial projects.", "Expand every plan before evaluating it.", "Use pavement as the only explanation."], "Combine data, community input, and trial projects."]
        ]
      },
      grammar: [
        ["Choose the correct verb: A series of neighborhood interviews ___ planned.", ["is", "are", "were"], "is"],
        ["Choose the clearest revision: The map identified hot areas. It did not explain why.", ["Although the map identified hot areas, it did not explain why.", "The map identified hot areas, it did not explain why.", "The map identified hot areas explaining why not."], "Although the map identified hot areas, it did not explain why."],
        ["Choose the sentence with correct parallel structure.", ["The plan measures temperatures, gathers interviews, and tests solutions.", "The plan measures temperatures, gathering interviews, and solutions are tested.", "The plan is measuring temperatures, interviews, and to test solutions."], "The plan measures temperatures, gathers interviews, and tests solutions."]
      ],
      writing: [
        "Write a concise summary of how cities use heat maps.",
        "Explain why evidence and community perspectives should be considered together.",
        "Develop an evidence-based proposal for addressing neighborhood heat. Include a counterpoint and a way to evaluate results."
      ]
    }
  };

  const gradeOptions = Object.keys(grades);
  const curriculum = window.MODULO_GRADE_CURRICULUM;
  const grade9Pathway = window.MODULO_GRADE9_PATHWAY;
  const params = new URLSearchParams(window.location.search);
  const gradeTitle = document.querySelector("#grade-title");
  const subjectSummary = document.querySelector("#subject-summary");
  const periodControl = document.querySelector("#period-control");
  const periodSelect = document.querySelector("#period-select");
  const gradeSixResources = document.querySelector("#grade-six-resources");
  const activityTitle = document.querySelector("#activity-title");
  const activityLevel = document.querySelector("#activity-level");
  const instructions = document.querySelector("#activity-instructions");
  const content = document.querySelector("#activity-content");
  const timerDisplay = document.querySelector("#timer");
  const feedback = document.querySelector("#feedback");
  const checkButton = document.querySelector("#check-answer");
  const retryButton = document.querySelector("#retry-activity");
  const levelButtons = [...document.querySelectorAll("[data-level]")];
  let currentGrade = gradeOptions.includes(params.get("grade")) ? params.get("grade") : null;
  let currentLevel = "easy";
  let currentPeriod = 0;
  let currentSubject = ["vocabulary", "reading", "grammar", "writing", "listening", "speaking"].includes(window.location.hash.slice(1))
    ? window.location.hash.slice(1)
    : "vocabulary";
  let complete = false;
  let practicedLesson = false;
  let listeningUtterance = null;
  let activeActivity = null;

  function cancelListeningAudio() {
    if (!("speechSynthesis" in window)) return;
    if (listeningUtterance) {
      listeningUtterance.onend = null;
      listeningUtterance.onerror = null;
      listeningUtterance = null;
    }
    window.speechSynthesis.cancel();
  }

  const savedGrade = localStorage.getItem("miss-salma-selected-grade");
  if (!currentGrade && gradeOptions.includes(savedGrade)) currentGrade = savedGrade;
  if (!currentGrade) currentGrade = gradeOptions[0];
  if (!curriculum[currentGrade] && ["listening", "speaking"].includes(currentSubject)) {
    currentSubject = "vocabulary";
  }
  localStorage.setItem("miss-salma-selected-grade", currentGrade);

  function updatePeriodOptions() {
    const gradeCurriculum = curriculum[currentGrade];
    periodControl.hidden = !gradeCurriculum;
    periodSelect.replaceChildren();
    if (!gradeCurriculum) {
      currentPeriod = 0;
      return;
    }
    gradeCurriculum.periods.forEach((period, index) => {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = period.title;
      periodSelect.append(option);
    });
    currentPeriod = Math.min(currentPeriod, gradeCurriculum.periods.length - 1);
    periodSelect.value = String(currentPeriod);
  }

  function updateGrade() {
    document.body.classList.toggle("grade-nine", currentGrade === "Grade 9");
    gradeTitle.textContent = grades[currentGrade].label;
    gradeSixResources.hidden = currentGrade !== "Grade 6";
    subjectSummary.textContent = curriculum[currentGrade]
      ? "Vocabulary · Grammar · Listening · Speaking · Reading · Writing"
      : "Vocabulary · Grammar · Reading · Writing";
    document.title = `${grades[currentGrade].label} Activities | Modulo`;
    updatePeriodOptions();
  }

  const timer = window.createActivityTimer(timerDisplay, () => {
    cancelListeningAudio();
    feedback.className = "feedback incorrect";
    feedback.textContent = "Time is up. Try again to have another go.";
    disableInputs(true);
    retryButton.hidden = false;
  });

  function disableInputs(disabled) {
    content.querySelectorAll("select, textarea, button, input").forEach(input => {
      input.disabled = disabled;
    });
    checkButton.disabled = disabled;
  }

  function renderActivity() {
    cancelListeningAudio();
    const level = levels[currentLevel];
    const item = grades[currentGrade][currentSubject];
    const gradeCurriculum = curriculum[currentGrade];
    const period = gradeCurriculum && gradeCurriculum.periods[currentPeriod];
    const grade9Unit = currentGrade === "Grade 9" && grade9Pathway.periods[currentPeriod];
    const grade9Activity = grade9Unit && grade9Unit[currentSubject][level.index];
    let lesson = period && period.skills[currentSubject];
    if (grade9Activity) {
      lesson = {
        vocabulary: [
          "Interpret and use period vocabulary, then apply accurate spelling in a meaningful context.",
          "Select a word that fits the evidence and identify its correct spelling.",
          "Connect the vocabulary and spelling choices to the period project."
        ],
        grammar: [
          `Use ${period.focus.toLowerCase()} to infer which grammar structure best expresses a precise meaning.`,
          "Choose a form that fits the context, time relationship, or speaker's degree of certainty.",
          "Explain the grammar clue that supports the selected answer."
        ],
        reading: [
          "Interpret an original, level-adapted text and infer meaning from more than one clue.",
          "Select an inference supported by evidence in the text, not by an unsupported assumption.",
          "Use the quoted textual evidence to justify the reading response."
        ],
        listening: [
          "Listen to an original spoken exchange or report and infer the speaker's meaning.",
          "Use spoken details and contrasts to support an inference.",
          "Listen, answer the question, then reveal the transcript to check your reasoning."
        ],
        speaking: [
          "Present and discuss the period theme, supporting a viewpoint with details.",
          "Organize a short contribution, respond to a partner, and check that your message is clear.",
          "Rehearse the discussion task and reflect on the speaking criteria."
        ],
        writing: [
          "Create a purposeful project product for an identified audience.",
          "Develop a clear point with relevant evidence, linking language, and checked spelling.",
          "Use the project checklist to review the draft before completing the activity."
        ]
      }[currentSubject];
    } else if (period && currentSubject === "vocabulary") {
      lesson = [
        `Recognise and use key English words about ${period.focus}.`,
        "Identifies and uses familiar words connected to this period’s lesson focus.",
        period.skills.reading[2]
      ];
    } else if (period && currentSubject === "grammar") {
      lesson = [
        `Practise the sentence patterns used when talking about ${period.focus}.`,
        period.skills.speaking[1],
        period.skills.speaking[2]
      ];
    }
    let activity = currentSubject === "reading" && item
      ? item.questions[level.index]
      : (currentSubject === "vocabulary" || currentSubject === "grammar") && item
        ? item[level.index]
        : null;
    if (grade9Activity && ["vocabulary", "grammar", "reading", "listening"].includes(currentSubject)) {
      activity = [grade9Activity.prompt, grade9Activity.options, grade9Activity.answer];
    }
    activeActivity = activity;
    complete = false;
    practicedLesson = false;
    const activitySeconds = grade9Activity && currentSubject === "writing"
      ? [300, 480, 600][level.index]
      : grade9Activity && currentSubject === "speaking"
        ? [120, 180, 240][level.index]
        : grade9Activity && currentSubject === "listening"
          ? [120, 180, 240][level.index]
          : level.seconds;
    timer.reset(activitySeconds);
    feedback.className = "feedback";
    feedback.textContent = "";
    retryButton.hidden = true;
    checkButton.disabled = false;
    checkButton.textContent = currentGrade === "Grade 9" && currentSubject === "writing"
      ? "Review project draft"
      : currentGrade === "Grade 9" && currentSubject === "speaking"
        ? "Finish speaking reflection"
        : currentGrade === "Grade 9" && currentSubject === "listening"
          ? "Check listening answer"
          : currentSubject === "listening" || currentSubject === "speaking" ? "Finish lesson" : "Check answer";
    activityLevel.textContent = level.label;
    activityTitle.textContent = {
      vocabulary: "Vocabulary challenge",
      reading: "Reading comprehension",
      grammar: "Grammar practice",
      writing: "Writing workshop",
      listening: "Listening lesson",
      speaking: "Speaking lesson"
    }[currentSubject];
    instructions.textContent = currentSubject === "listening"
      ? currentGrade === "Grade 9" ? "Listen to the short report, infer the speaker's meaning, then answer." : "Listen to the spoken lesson task, then mark your practice complete."
      : currentSubject === "speaking"
        ? "Say the lesson task aloud, then mark your speaking practice complete."
        : currentSubject === "reading"
        ? currentGrade === "Grade 9" && currentPeriod === 0
          ? "Read the exchange, answer the inference question, and support your answer with a detail from the text."
          : "Read the passage, then answer the question."
      : currentSubject === "writing"
          ? currentGrade === "Grade 9"
            ? "Create a draft for the period project, meet the suggested word target, and review each success criterion."
            : "Write your response in the space below. There is no single right answer."
          : "Choose the best answer, then check your work.";
    content.replaceChildren();

    if (period) {
      const brief = document.createElement("section");
      brief.className = currentGrade === "Grade 9" ? "lesson-brief grade-nine-brief" : "lesson-brief";
      const heading = document.createElement("h3");
      heading.textContent = `${gradeCurriculum.sourceClass} curriculum · ${period.title}`;
      const focus = document.createElement("p");
      focus.textContent = `Lesson focus: ${period.focus}.`;
      brief.append(heading, focus);
      if (grade9Unit) {
        const pathway = document.createElement("p");
        pathway.className = "period-pathway";
        pathway.textContent = `Year pathway: ${grade9Unit.pathway}`;
        brief.append(pathway);
        const example = grade9Unit.implementationExamples[level.index];
        const exampleSection = document.createElement("section");
        exampleSection.className = "implementation-example";
        const exampleHeading = document.createElement("h4");
        exampleHeading.textContent = `${level.label} case study · ${example.title}`;
        const exampleTask = document.createElement("p");
        exampleTask.textContent = example.task;
        const exampleSource = document.createElement("a");
        exampleSource.href = "https://eduscol.education.gouv.fr/sites/default/files/document/exemplesmiseenoeuvreanglaiscollegepdf-111873.pdf";
        exampleSource.target = "_blank";
        exampleSource.rel = "noopener noreferrer";
        exampleSource.textContent = "Eduscol implementation examples (PDF, pp. 14–18)";
        exampleSection.append(exampleHeading, exampleTask, exampleSource);
        brief.append(exampleSection);
      }
      if (gradeCurriculum.levelDescription) {
        const benchmark = document.createElement("p");
        benchmark.className = "curriculum-benchmark";
        benchmark.textContent = gradeCurriculum.levelDescription;
        brief.append(benchmark);
      }

      if (lesson) {
        const details = document.createElement("dl");
        [
          ["Learning objective", lesson[0]],
          ["Success criteria", lesson[1]],
          ["Suggested lesson task", lesson[2]]
        ].forEach(([label, value]) => {
          const term = document.createElement("dt");
          term.textContent = label;
          const description = document.createElement("dd");
          description.textContent = value;
          const item = document.createElement("div");
          item.append(term, description);
          details.append(item);
        });
        brief.append(details);
      } else {
        const connection = document.createElement("p");
        connection.className = "lesson-task";
        connection.textContent = `Apply the words and sentence patterns from this lesson: ${period.focus}.`;
        brief.append(connection);
      }
      if (period.competencies && period.competencies.length) {
        const competencyList = document.createElement("details");
        competencyList.className = "competency-list";
        const summary = document.createElement("summary");
        summary.textContent = `Curriculum competencies (${period.competencies.length})`;
        const list = document.createElement("ul");
        period.competencies.forEach(competency => {
          const entry = document.createElement("li");
          const area = document.createElement("span");
          area.className = "competency-area";
          area.textContent = competency.area;
          const title = document.createElement("h4");
          title.textContent = competency.title;
          const outcome = document.createElement("p");
          outcome.textContent = competency.outcome;
          entry.append(area, title, outcome);
          list.append(entry);
        });
        competencyList.append(summary, list);
        brief.append(competencyList);
      }
      content.append(brief);
    }

    if (currentGrade === "Grade 6" && currentPeriod === 0 && currentSubject === "grammar") {
      const brief = document.createElement("section");
      brief.className = "lesson-brief";
      const heading = document.createElement("h3");
      heading.textContent = "Learning period 1 · People and characters";
      const objective = document.createElement("p");
      objective.textContent = "Grammar focus: use have and has to describe a character's appearance, family, and possessions.";
      const task = document.createElement("p");
      task.className = "lesson-task";
      task.textContent = "Practise have with I/you/we/they; has with he/she/it; and questions and negatives with do/does.";
      const worksheetLink = document.createElement("a");
      worksheetLink.className = "skill-action";
      worksheetLink.href = "grammar/verb-to-have.html?grade=Grade%206";
      worksheetLink.textContent = "Open the full Have and Has Grammar Lab";
      brief.append(heading, objective, task, worksheetLink);
      content.append(brief);
    }

    if (grade9Activity && currentSubject === "listening") {
      const task = document.createElement("p");
      task.className = "question";
      task.textContent = `${grade9Activity.title}: Listen for the detail that best supports an inference.`;
      const playButton = document.createElement("button");
      playButton.type = "button";
      playButton.className = "skill-action";
      playButton.textContent = "Play listening passage";
      const transcript = document.createElement("details");
      transcript.className = "listening-transcript";
      transcript.hidden = true;
      const transcriptSummary = document.createElement("summary");
      transcriptSummary.textContent = "Reveal transcript";
      const transcriptText = document.createElement("p");
      transcriptText.textContent = grade9Activity.script;
      transcript.append(transcriptSummary, transcriptText);
      playButton.addEventListener("click", () => {
        timer.start();
        if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
          transcript.hidden = false;
          transcript.open = true;
          practicedLesson = true;
          feedback.className = "feedback incorrect";
          feedback.textContent = "Audio playback is unavailable. Read the transcript aloud once, then answer the listening question.";
          return;
        }
        cancelListeningAudio();
        const utterance = new SpeechSynthesisUtterance(grade9Activity.script);
        utterance.lang = "en-US";
        utterance.rate = currentLevel === "hard" ? 0.95 : currentLevel === "medium" ? 0.9 : 0.85;
        utterance.onend = () => {
          if (listeningUtterance !== utterance) return;
          listeningUtterance = null;
          practicedLesson = true;
          transcript.hidden = false;
          feedback.className = "feedback";
          feedback.textContent = "Listening complete. Answer the inference question, then reveal the transcript to check.";
        };
        utterance.onerror = event => {
          if (listeningUtterance !== utterance) return;
          listeningUtterance = null;
          practicedLesson = true;
          transcript.hidden = false;
          feedback.className = "feedback incorrect";
          feedback.textContent = `Audio playback failed: ${event.error}. You can read the transcript aloud instead.`;
        };
        listeningUtterance = utterance;
        window.speechSynthesis.speak(utterance);
      });
      content.append(task, playButton);
      content.append(renderAnswerSelect(activity[0], activity[1], "Listening inference"));
      content.append(transcript);
      return;
    }

    if (grade9Activity && currentSubject === "speaking") {
      const task = document.createElement("p");
      task.className = "question";
      task.textContent = grade9Activity.prompt;
      const steps = document.createElement("ol");
      steps.className = "activity-scaffold";
      grade9Activity.steps.forEach(step => {
        const entry = document.createElement("li");
        entry.textContent = step;
        steps.append(entry);
      });
      const question = document.createElement("p");
      question.className = "speaking-follow-up";
      question.textContent = `Partner follow-up: ${grade9Activity.peerQuestion}`;
      const reflection = document.createElement("div");
      reflection.className = "speaking-reflection";
      ["I supported my point with a relevant detail.", "I responded to the partner question."].forEach(statement => {
        const label = document.createElement("label");
        const input = document.createElement("input");
        input.type = "checkbox";
        label.append(input, document.createTextNode(statement));
        reflection.append(label);
      });
      const practiceButton = document.createElement("button");
      practiceButton.type = "button";
      practiceButton.className = "skill-action";
      practiceButton.textContent = "I rehearsed the speaking task";
      practiceButton.addEventListener("click", () => {
        timer.start();
        practicedLesson = true;
        feedback.className = "feedback";
        feedback.textContent = "Rehearsal noted. Use the partner question to continue the exchange, then finish the reflection.";
      });
      content.append(task, steps, question, reflection, practiceButton);
      return;
    }

    if (currentSubject === "listening" || currentSubject === "speaking") {
      const task = document.createElement("p");
      task.className = "question";
      task.textContent = lesson ? lesson[2] : "Practise the current lesson aloud.";
      if (currentSubject === "listening") {
        const playButton = document.createElement("button");
        playButton.type = "button";
        playButton.className = "skill-action";
        playButton.textContent = "Play listening task";
        playButton.addEventListener("click", () => {
          timer.start();
          if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
            practicedLesson = true;
            feedback.className = "feedback incorrect";
            feedback.textContent = "Audio playback is unavailable. Read the lesson task and practise it with a teacher before finishing.";
            return;
          }
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(task.textContent);
          utterance.lang = "en-US";
          utterance.onend = () => {
            if (listeningUtterance !== utterance) return;
            listeningUtterance = null;
            practicedLesson = true;
            feedback.className = "feedback";
            feedback.textContent = "You heard the lesson task. Press Finish lesson when you are ready.";
          };
          utterance.onerror = event => {
            if (listeningUtterance !== utterance) return;
            listeningUtterance = null;
            practicedLesson = true;
            feedback.className = "feedback incorrect";
            feedback.textContent = `Audio playback failed: ${event.error}. Read the lesson task and practise it with a teacher before finishing.`;
          };
          listeningUtterance = utterance;
          window.speechSynthesis.speak(utterance);
        });
        content.append(task, playButton);
      } else {
        const practiceButton = document.createElement("button");
        practiceButton.type = "button";
        practiceButton.className = "skill-action";
        practiceButton.textContent = "I practised speaking aloud";
        practiceButton.addEventListener("click", () => {
          timer.start();
          practicedLesson = true;
          feedback.className = "feedback";
          feedback.textContent = "Well done practising aloud. Press Finish lesson when you are ready.";
        });
        content.append(task, practiceButton);
      }
      return;
    }

    if (currentSubject === "reading" && (item || grade9Activity)) {
      const passage = document.createElement("p");
      passage.className = "passage";
      passage.textContent = grade9Activity ? `${grade9Activity.title}. ${grade9Activity.text}` : item.passage;
      content.append(passage);
      if (currentGrade === "Grade 9" && currentPeriod === 0) {
        const evidencePrompt = document.createElement("label");
        evidencePrompt.className = "evidence-prompt";
        evidencePrompt.textContent = "Evidence check: Which detail from the text supports your inference?";
        const evidenceResponse = document.createElement("textarea");
        evidenceResponse.className = "evidence-response";
        evidenceResponse.setAttribute("aria-label", "Text evidence for your inference");
        evidenceResponse.placeholder = "Quote or paraphrase a detail from the passage...";
        evidencePrompt.append(evidenceResponse);
        content.append(evidencePrompt);
      }
    }

    if (currentSubject === "writing") {
      if (grade9Activity) {
        const projectTitle = document.createElement("h3");
        projectTitle.className = "project-title";
        projectTitle.textContent = `Project: ${grade9Activity.project}`;
        const prompt = document.createElement("p");
        prompt.className = "question";
        prompt.textContent = grade9Activity.prompt;
        const scaffold = document.createElement("ul");
        scaffold.className = "activity-scaffold";
        grade9Activity.scaffolds.forEach(stem => {
          const entry = document.createElement("li");
          entry.textContent = stem;
          scaffold.append(entry);
        });
        const checklist = document.createElement("ul");
        checklist.className = "project-checklist";
        grade9Activity.checks.forEach(check => {
          const entry = document.createElement("li");
          const label = document.createElement("label");
          const input = document.createElement("input");
          input.type = "checkbox";
          label.append(input, document.createTextNode(check));
          entry.append(label);
          checklist.append(entry);
        });
        const response = document.createElement("textarea");
        response.className = "writing-response";
        response.id = "writing-response";
        response.setAttribute("aria-label", "Your project draft");
        response.placeholder = `Draft your response (aim for at least ${grade9Activity.minimumWords} words).`;
        const wordCount = document.createElement("p");
        wordCount.className = "word-count";
        wordCount.textContent = `0 words · suggested minimum ${grade9Activity.minimumWords}`;
        response.addEventListener("input", () => {
          timer.start();
          const words = response.value.trim().split(/\s+/).filter(Boolean).length;
          wordCount.textContent = `${words} words · suggested minimum ${grade9Activity.minimumWords}`;
        });
        content.append(projectTitle, prompt, scaffold, response, wordCount);
        const checklistTitle = document.createElement("h4");
        checklistTitle.className = "project-checklist-title";
        checklistTitle.textContent = "Review your draft";
        content.append(checklistTitle, checklist);
        return;
      }
      const prompt = document.createElement("p");
      prompt.className = "question";
      prompt.textContent = lesson ? lesson[2] : item[level.index];
      const response = document.createElement("textarea");
      response.className = "writing-response";
      response.id = "writing-response";
      response.setAttribute("aria-label", "Your writing response");
      response.placeholder = "Type your ideas here...";
      response.addEventListener("input", () => timer.start(), { once: true });
      content.append(prompt, response);
      return;
    }

    if (!activity) {
      const unavailable = document.createElement("p");
      unavailable.className = "feedback incorrect";
      unavailable.textContent = "There is no activity available for this grade and subject.";
      content.append(unavailable);
      checkButton.disabled = true;
      return;
    }

    if (grade9Activity && currentSubject === "vocabulary") {
      const vocabularySelect = renderAnswerSelect(activity[0], activity[1], "Vocabulary answer");
      vocabularySelect.classList.add("vocabulary-answer");
      const spellingPrompt = document.createElement("p");
      spellingPrompt.className = "question";
      spellingPrompt.textContent = `Spelling check: choose the correct spelling of “${grade9Activity.spellingWord}”.`;
      const spellingSelect = renderAnswerSelect(
        spellingPrompt.textContent,
        grade9Activity.spellings,
        "Spelling answer"
      );
      spellingSelect.classList.add("spelling-answer");
      content.append(vocabularySelect, spellingSelect);
      return;
    }

    if (grade9Activity && currentSubject === "grammar") {
      const context = document.createElement("p");
      context.className = "grammar-context";
      context.textContent = grade9Activity.context;
      content.append(context);
    }

    content.append(renderAnswerSelect(activity[0], activity[1], "Choose your answer"));
  }

  function renderAnswerSelect(question, options, label) {
    const wrapper = document.createElement("div");
    wrapper.className = "answer-prompt";
    const prompt = document.createElement("p");
    prompt.className = "question";
    prompt.textContent = question;
    wrapper.append(prompt);
    const select = document.createElement("select");
    select.className = "answer-select";
    select.setAttribute("aria-label", label);
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Choose an answer";
    select.append(placeholder);
    options.forEach(answer => {
      const option = document.createElement("option");
      option.value = answer;
      option.textContent = answer;
      select.append(option);
    });
    select.addEventListener("change", () => timer.start(), { once: true });
    wrapper.append(select);
    return wrapper;
  }

  function activateSubject(subject) {
    if (!["vocabulary", "reading", "grammar", "writing", "listening", "speaking"].includes(subject)) return;
    currentSubject = subject;
    renderActivity();
  }

  levelButtons.forEach(button => {
    button.addEventListener("click", () => {
      currentLevel = button.dataset.level;
      levelButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      renderActivity();
    });
  });

  periodSelect.addEventListener("change", () => {
    currentPeriod = Number(periodSelect.value);
    renderActivity();
  });

  window.addEventListener("hashchange", () => activateSubject(window.location.hash.slice(1)));

  checkButton.addEventListener("click", () => {
    if (complete || timer.expired) return;
    timer.start();
    if (currentSubject === "writing") {
      const response = content.querySelector("textarea").value.trim();
      if (currentGrade === "Grade 9") {
        const words = response.split(/\s+/).filter(Boolean).length;
        const minimumWords = grade9Pathway.periods[currentPeriod].writing[levels[currentLevel].index].minimumWords;
        if (words < minimumWords) {
          feedback.className = "feedback incorrect";
          feedback.textContent = `Your draft has ${words} words. Add at least ${minimumWords} words, then review the checklist.`;
          return;
        }
        const checks = [...content.querySelectorAll(".project-checklist input")];
        if (checks.some(check => !check.checked)) {
          feedback.className = "feedback incorrect";
          feedback.textContent = "Review your draft and tick each checklist item before you finish.";
          return;
        }
        complete = true;
        timer.stop();
        feedback.className = "feedback correct";
        feedback.textContent = "Project draft reviewed. You met the suggested length and checked each success criterion.";
        window.celebrate?.();
        disableInputs(true);
        return;
      }
      if (!response) {
        feedback.className = "feedback incorrect";
        feedback.textContent = "Add a few words first, then save your writing.";
        return;
      }
      complete = true;
      timer.stop();
      feedback.className = "feedback correct";
      feedback.textContent = "Nice work getting your ideas down. Read them once more and check your punctuation.";
      disableInputs(true);
      return;
    }

    if (currentSubject === "listening" || currentSubject === "speaking") {
      if (currentGrade === "Grade 9" && currentSubject === "listening") {
        if (!practicedLesson) {
          feedback.className = "feedback incorrect";
          feedback.textContent = "Play the passage or use the transcript before checking your answer.";
          return;
        }
        const answer = content.querySelector("select").value;
        if (!answer) {
          feedback.className = "feedback incorrect";
          feedback.textContent = "Choose an answer before checking your listening.";
          return;
        }
        if (answer !== activeActivity[2]) {
          feedback.className = "feedback incorrect";
          feedback.textContent = "Not quite. Listen again or reveal the transcript, then try another answer.";
          return;
        }
        complete = true;
        timer.stop();
        feedback.className = "feedback correct";
        feedback.textContent = "That's right. Your inference is supported by the listening details.";
        window.celebrate?.();
        disableInputs(true);
        return;
      }
      if (currentGrade === "Grade 9" && currentSubject === "speaking") {
        const checks = [...content.querySelectorAll(".speaking-reflection input")];
        if (!practicedLesson || checks.some(check => !check.checked)) {
          feedback.className = "feedback incorrect";
          feedback.textContent = "Rehearse the task and complete both reflection checks before finishing.";
          return;
        }
      }
      if (!practicedLesson) {
        feedback.className = "feedback incorrect";
        feedback.textContent = currentSubject === "listening"
          ? "Play the listening task before finishing this lesson."
          : "Practise the speaking task aloud before finishing this lesson.";
        return;
      }
      complete = true;
      timer.stop();
      feedback.className = "feedback correct";
      feedback.textContent = currentSubject === "listening"
        ? "Listening practice complete. Great work!"
        : "Speaking practice complete. Great work!";
      window.celebrate?.();
      disableInputs(true);
      return;
    }

    const selects = [...content.querySelectorAll("select")];
    if (selects.some(select => !select.value)) {
      feedback.className = "feedback incorrect";
      feedback.textContent = "Choose an answer first, then check again.";
      return;
    }
    const isGrade9 = currentGrade === "Grade 9";
    const correct = isGrade9
      ? selects.every((select, index) => select.value === (currentSubject === "vocabulary" && index === 1
        ? grade9Pathway.periods[currentPeriod].vocabulary[levels[currentLevel].index].spellingAnswer
        : activeActivity[2]))
      : selects[0].value === activeActivity[2];
    if (correct) {
      if (isGrade9 && currentSubject === "reading" && currentPeriod === 0) {
        const evidence = content.querySelector(".evidence-response").value.trim();
        if (evidence.length < 8) {
          feedback.className = "feedback incorrect";
          feedback.textContent = "Add a short quote or paraphrase from the passage to support your inference.";
          return;
        }
      }
      complete = true;
      timer.stop();
      feedback.className = "feedback correct";
      if (isGrade9 && currentSubject === "grammar") {
        feedback.textContent = `${grade9Pathway.periods[currentPeriod].grammar[levels[currentLevel].index].reasoning} That's right!`;
      } else if (isGrade9 && currentSubject === "reading") {
        feedback.textContent = `Your evidence supports the inference. Compare it with this clue: ${grade9Pathway.periods[currentPeriod].reading[levels[currentLevel].index].evidence}`;
      } else if (isGrade9 && currentSubject === "vocabulary") {
        feedback.textContent = "Both choices are correct. Great vocabulary and spelling!";
      } else {
        feedback.textContent = "That's right! Great work.";
      }
      window.celebrate?.();
      disableInputs(true);
    } else {
      feedback.className = "feedback incorrect";
      feedback.textContent = isGrade9 && currentSubject === "vocabulary"
        ? "Not quite. Check both the word meaning and its spelling, then try again."
        : "Not quite. Try another answer.";
    }
  });

  retryButton.addEventListener("click", renderActivity);

  updateGrade();
  renderActivity();
})();
