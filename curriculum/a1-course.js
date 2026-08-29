(function () {
  const unit = (id, title, subtitle, minutes, goal, vocabulary, dialogue, grammar, quiz, speaking, writing) => ({
    id, title, subtitle, minutes, goal, vocabulary, dialogue, grammar, quiz, speaking, writing,
    audio: `audio/a1-${id}.mp3`
  });

  window.A1_COURSE = {
    level: "A1",
    title: "Your first Norwegian",
    description: "A complete 30-unit course that helps you understand and use simple Norwegian in everyday life.",
    outcomes: [
      "Introduce yourself and ask simple questions",
      "Understand slow, clear everyday speech",
      "Handle basic transactions, travel and appointments",
      "Write short messages and simple personal information"
    ],
    units: [
      unit("01", "Hei! Jeg heter…", "Greetings and introductions", 35,
        "Greet people, introduce yourself, and ask someone’s name and where they come from.",
        [
          ["hei", "hello / hi", "Hei! Hvordan går det?"], ["å hete", "to be called", "Jeg heter Eleni."],
          ["hyggelig", "nice / pleased", "Hyggelig å møte deg."], ["hvor", "where", "Hvor kommer du fra?"],
          ["å komme fra", "to come from", "Jeg kommer fra Hellas."], ["å bo", "to live", "Jeg bor i Oslo."],
          ["også", "also", "Jeg lærer også norsk."], ["ha det", "goodbye", "Ha det bra!"]
        ],
        [
          ["Nora", "Hei! Jeg heter Nora. Hva heter du?", "Hi! My name is Nora. What is your name?"],
          ["Alex", "Jeg heter Alex. Hyggelig å møte deg.", "My name is Alex. Nice to meet you."],
          ["Nora", "Hyggelig! Hvor kommer du fra?", "Nice to meet you! Where are you from?"],
          ["Alex", "Jeg kommer fra Hellas, men jeg bor i Bergen.", "I come from Greece, but I live in Bergen."]
        ],
        { title: "Personal pronouns and være", explanation: "The verb være (to be) becomes er for every person in the present tense.", examples: ["Jeg er gresk.", "Du er student.", "Hun er norsk."] },
        [
          ["How do you say ‘My name is Maria’ in Norwegian?", ["Jeg er Maria.", "Jeg heter Maria.", "Jeg bor Maria."], 1],
          ["What does ‘Hvor kommer du fra?’ mean?", ["Where do you live?", "How are you?", "Where are you from?"], 2],
          ["Complete: Jeg ___ fra Hellas.", ["kommer", "heter", "har"], 0]
        ],
        ["Say your name and country.", "Ask someone what their name is.", "Say which city you live in."],
        "Write four sentences about your name, country, city and language."
      ),
      unit("02", "Tall, tid og dato", "Numbers, time and dates", 40,
        "Say numbers, tell the time, state your age and give a simple date.",
        [
          ["et tall", "a number", "Tallet er ti."], ["klokka", "the time / clock", "Klokka er åtte."],
          ["i dag", "today", "I dag er det mandag."], ["i morgen", "tomorrow", "Vi møtes i morgen."],
          ["en uke", "a week", "En uke har sju dager."], ["en måned", "a month", "Mai er en fin måned."],
          ["gammel", "old / aged", "Jeg er tretti år gammel."], ["når", "when", "Når begynner kurset?"]
        ],
        [
          ["Sara", "Når begynner norskkurset?", "When does the Norwegian course begin?"],
          ["Lars", "Det begynner klokka halv seks.", "It begins at half past five."],
          ["Sara", "Er det i dag?", "Is it today?"],
          ["Lars", "Nei, det er tirsdag 12. september.", "No, it is Tuesday, 12 September."]
        ],
        { title: "Telling time in Norwegian", explanation: "halv seks means half an hour before six: 5:30. Use klokka er to tell the time.", examples: ["Klokka er fem.", "Klokka er halv seks.", "Kurset begynner klokka sju."] },
        [
          ["What time is ‘halv ni’?", ["8:30", "9:30", "9:00"], 0],
          ["How do you ask ‘When does it begin?’", ["Hvor begynner det?", "Når begynner det?", "Hva begynner det?"], 1],
          ["How many days are there in an uke?", ["fem", "sju", "ti"], 1]
        ],
        ["Say what time it is now.", "Say the date of your birthday.", "Say how old you are."],
        "Write a short invitation with a day, date and time."
      ),
      unit("03", "Familien min", "Family and people", 40,
        "Describe your family and give simple information about people.",
        [
          ["en familie", "a family", "Jeg har en stor familie."], ["en mor", "a mother", "Moren min heter Anna."],
          ["en far", "a father", "Faren min bor i Athen."], ["et barn", "a child", "De har ett barn."],
          ["en søster", "a sister", "Jeg har en søster."], ["en bror", "a brother", "Broren min er lærer."],
          ["gift", "married", "Hun er gift."], ["å jobbe", "to work", "Han jobber på sykehus."]
        ],
        [
          ["Mina", "Har du søsken?", "Do you have any siblings?"],
          ["Jon", "Ja, jeg har en søster og to brødre.", "Yes, I have one sister and two brothers."],
          ["Mina", "Hvor bor familien din?", "Where does your family live?"],
          ["Jon", "Foreldrene mine bor i Trondheim.", "My parents live in Trondheim."]
        ],
        { title: "Possessive words", explanation: "A possessive can follow the noun: familien min, broren din. The noun then takes its definite form.", examples: ["moren min", "faren din", "vennene våre"] },
        [
          ["What does ‘søsknene mine’ mean?", ["my friends", "my siblings", "my parents"], 1],
          ["Complete: Jeg ___ to brødre.", ["er", "har", "bor"], 1],
          ["What is the definite form of en bror?", ["broren", "brorene", "brorer"], 0]
        ],
        ["Describe two people in your family.", "Say where your parents live.", "Ask someone whether they have siblings."],
        "Write five simple sentences about your family or an imaginary family."
      ),
      unit("04", "En vanlig dag", "My daily routine", 45,
        "Describe your day using common verbs and time expressions.",
        [
          ["å stå opp", "to get up", "Jeg står opp klokka sju."], ["å spise", "to eat", "Vi spiser frokost."],
          ["å dra", "to leave / go", "Hun drar på jobb."], ["å begynne", "to begin", "Jobben begynner klokka ni."],
          ["å slutte", "to finish", "Jeg slutter klokka fire."], ["alltid", "always", "Han er alltid tidlig."],
          ["ofte", "often", "Vi trener ofte."], ["aldri", "never", "Jeg drikker aldri kaffe."]
        ],
        [
          ["Eva", "Når står du opp?", "When do you get up?"],
          ["Omar", "Jeg står opp klokka halv sju og spiser frokost.", "I get up at half past six and eat breakfast."],
          ["Eva", "Hva gjør du etter jobb?", "What do you do after work?"],
          ["Omar", "Jeg lager middag og går ofte en tur.", "I make dinner and often go for a walk."]
        ],
        { title: "The present tense", explanation: "Most verbs form the present tense with -r. The form is the same for every person.", examples: ["å jobbe → jobber", "å spise → spiser", "å gå → går"] },
        [
          ["Complete: Hun ___ frokost.", ["spise", "spiser", "spist"], 1],
          ["What does ‘aldri’ mean?", ["always", "sometimes", "never"], 2],
          ["Which sentence is correct?", ["Jeg jobber i Oslo.", "Jeg jobbe i Oslo.", "Jeg jobb i Oslo."], 0]
        ],
        ["Describe your morning in three sentences.", "Say what you do after work.", "Use ofte and aldri."],
        "Write six sentences about a typical weekday."
      ),
      unit("05", "På kafé", "Food, drink and ordering", 40,
        "Order politely and understand basic questions in a café.",
        [
          ["en kaffe", "a coffee", "Jeg vil ha en kaffe."], ["et glass", "a glass", "Et glass vann, takk."],
          ["sulten", "hungry", "Jeg er sulten."], ["tørst", "thirsty", "Hun er tørst."],
          ["å bestille", "to order", "Vi vil bestille."], ["å betale", "to pay", "Kan jeg betale?"],
          ["regningen", "the bill", "Kan vi få regningen?"], ["gjerne", "gladly / would like", "Jeg vil gjerne ha te."]
        ],
        [
          ["Servitør", "Hei! Hva vil du ha?", "Hello! What would you like?"],
          ["Kunde", "Jeg vil gjerne ha en kaffe og et ostesmørbrød.", "I would like a coffee and a cheese sandwich."],
          ["Servitør", "Vil du ha melk i kaffen?", "Would you like milk in your coffee?"],
          ["Kunde", "Ja, takk. Kan jeg betale med kort?", "Yes, please. Can I pay by card?"]
        ],
        { title: "Polite requests", explanation: "vil gjerne ha is a natural way to order. Use kan jeg… to ask a polite question.", examples: ["Jeg vil gjerne ha kaffe.", "Kan jeg få menyen?", "Kan vi betale?"] },
        [
          ["Which is the most natural way to order?", ["Kaffe!", "Jeg vil gjerne ha en kaffe.", "Du gir kaffe."], 1],
          ["What are you asking for with ‘regningen’?", ["the menu", "the bill", "the booking confirmation"], 1],
          ["Complete: Kan jeg betale ___ kort?", ["på", "med", "til"], 1]
        ],
        ["Order a coffee and something to eat.", "Ask whether you can pay by card.", "Ask for the bill."],
        "Write a short four-line dialogue between a customer and a server."
      ),
      unit("06", "Hvor er stasjonen?", "Places and directions", 45,
        "Ask where something is and follow simple directions.",
        [
          ["til høyre", "to the right", "Ta til høyre."], ["til venstre", "to the left", "Sving til venstre."],
          ["rett fram", "straight ahead", "Gå rett fram."], ["ved siden av", "next to", "Kafeen er ved siden av banken."],
          ["mellom", "between", "Butikken ligger mellom to hus."], ["en stasjon", "a station", "Stasjonen er nær."],
          ["langt", "far", "Er det langt?"], ["å finne", "to find", "Jeg finner ikke hotellet."]
        ],
        [
          ["Turist", "Unnskyld, hvor er togstasjonen?", "Excuse me, where is the railway station?"],
          ["Lokal", "Gå rett fram og ta til venstre ved banken.", "Go straight ahead and turn left at the bank."],
          ["Turist", "Er det langt herfra?", "Is it far from here?"],
          ["Lokal", "Nei, det tar omtrent fem minutter.", "No, it takes about five minutes."]
        ],
        { title: "Prepositions of place", explanation: "Use i for being inside a city or country, på for many public places, and ved for being near something.", examples: ["i Oslo", "på stasjonen", "ved banken"] },
        [
          ["What does ‘rett fram’ mean?", ["right", "straight ahead", "back"], 1],
          ["Complete: Kafeen er ___ siden av banken.", ["ved", "på", "til"], 0],
          ["How do you ask whether it is far?", ["Er det langt?", "Er det høyre?", "Er det mellom?"], 0]
        ],
        ["Ask where the station is.", "Give directions using høyre and venstre.", "Say how long it takes."],
        "Write simple directions from your home to a nearby shop."
      ),
      unit("07", "I butikken", "Shopping, prices and quantities", 40,
        "Ask about prices, request products and understand simple quantities.",
        [
          ["å koste", "to cost", "Hva koster den?"], ["dyr", "expensive", "Jakken er for dyr."],
          ["billig", "cheap", "Brødet er billig."], ["en størrelse", "a size", "Har dere en annen størrelse?"],
          ["en kilo", "a kilogram", "Jeg trenger en kilo epler."], ["litt", "a little", "Jeg vil ha litt ost."],
          ["mye", "a lot / much", "Det er mye sukker."], ["å kjøpe", "to buy", "Hun kjøper en genser."]
        ],
        [
          ["Kunde", "Unnskyld, hva koster denne genseren?", "Excuse me, how much does this jumper cost?"],
          ["Ansatt", "Den koster fire hundre kroner.", "It costs four hundred kroner."],
          ["Kunde", "Har dere den i en større størrelse?", "Do you have it in a larger size?"],
          ["Ansatt", "Ja, jeg skal finne en til deg.", "Yes, I will find one for you."]
        ],
        { title: "Denne, dette and disse", explanation: "Use denne with en words, dette with et words and disse with plural nouns.", examples: ["denne genseren", "dette eplet", "disse skoene"] },
        [
          ["Which word goes with et brød?", ["denne", "dette", "disse"], 1],
          ["What does ‘Hva koster den?’ mean?", ["What size is it?", "How much does it cost?", "Where is it?"], 1],
          ["The opposite of dyr is…", ["billig", "stor", "mye"], 0]
        ],
        ["Ask the price of a product.", "Ask for a different size.", "Buy one kilogram of apples."],
        "Write a shopping list and four phrases you would use in the shop."
      ),
      unit("08", "Hjemmet mitt", "Home and everyday needs", 45,
        "Describe a home and talk about simple household needs.",
        [
          ["et rom", "a room", "Leiligheten har tre rom."], ["et kjøkken", "a kitchen", "Kjøkkenet er lite."],
          ["et bad", "a bathroom", "Badet er nytt."], ["en leilighet", "a flat / apartment", "Vi leier en leilighet."],
          ["å leie", "to rent", "Jeg vil leie et rom."], ["ledig", "available / vacant", "Er rommet ledig?"],
          ["varm", "warm", "Det er varmt inne."], ["kald", "cold", "Soverommet er kaldt."]
        ],
        [
          ["Leietaker", "Hei, jeg ringer om rommet. Er det fortsatt ledig?", "Hello, I am calling about the room. Is it still available?"],
          ["Utleier", "Ja. Det er et stort rom i en rolig leilighet.", "Yes. It is a large room in a quiet flat."],
          ["Leietaker", "Hvor mye er husleien?", "How much is the rent?"],
          ["Utleier", "Den er seks tusen kroner i måneden.", "It is six thousand kroner per month."]
        ],
        { title: "The definite form of nouns", explanation: "The ending identifies ‘the’ specific item: en stol → stolen, et rom → rommet.", examples: ["leiligheten", "kjøkkenet", "rommet"] },
        [
          ["What is the definite form of et bad?", ["baden", "badet", "bader"], 1],
          ["What does ‘ledig’ mean?", ["furnished", "available", "expensive"], 1],
          ["Complete: seks tusen kroner ___ måneden.", ["i", "på", "om"], 0]
        ],
        ["Describe the rooms in your home.", "Ask whether a room is available.", "Say how much the rent is."],
        "Write a short advertisement for a room to rent."
      ),
      unit("09", "Vær og klær", "Weather and clothes", 40,
        "Understand a simple forecast and describe what you are wearing.",
        [
          ["vær", "weather", "Hvordan er været?"], ["sol", "sun", "Sola skinner."],
          ["regn", "rain", "Det kommer regn."], ["snø", "snow", "Det er mye snø."],
          ["en jakke", "a jacket", "Ta på deg en jakke."], ["sko", "shoes", "Jeg trenger varme sko."],
          ["å fryse", "to feel cold", "Jeg fryser."], ["å ha på seg", "to wear", "Hun har på seg en blå genser."]
        ],
        [
          ["Ida", "Hvordan er været i dag?", "What is the weather like today?"],
          ["Per", "Det er kaldt og det skal regne senere.", "It is cold and it is going to rain later."],
          ["Ida", "Da tar jeg på meg regnjakke og støvler.", "Then I will put on a raincoat and boots."],
          ["Per", "God idé. Det blåser også mye.", "Good idea. It is also very windy."]
        ],
        { title: "Impersonal det for weather", explanation: "Weather expressions usually begin with det: det regner, det snør, det er kaldt.", examples: ["Det regner.", "Det er varmt.", "Det blåser."] },
        [
          ["How do you say ‘it is raining’?", ["Det regner.", "Det regn.", "Det er regne."], 0],
          ["What do you wear when it rains?", ["regnjakke", "solbriller", "shorts"], 0],
          ["What does ‘Jeg fryser’ mean?", ["I feel hot.", "I feel cold.", "I am getting wet."], 1]
        ],
        ["Describe today’s weather.", "Say what you wear when it is cold.", "Give one simple piece of advice for rain."],
        "Write a three-sentence weather forecast and recommend suitable clothes."
      ),
      unit("10", "Fritid og planer", "Free time and plans", 45,
        "Talk about interests, suggest an activity and arrange to meet.",
        [
          ["fritid", "free time", "Hva gjør du i fritiden?"], ["å like", "to like", "Jeg liker å lese."],
          ["å trene", "to exercise", "Hun trener to ganger i uka."], ["å møtes", "to meet", "Skal vi møtes?"],
          ["kanskje", "perhaps / maybe", "Kanskje på lørdag?"], ["sammen", "together", "Vi kan lage mat sammen."],
          ["en helg", "a weekend", "Hva gjør du i helgen?"], ["å passe", "to suit / work", "Passer det klokka seks?"]
        ],
        [
          ["Lina", "Hva skal du gjøre i helgen?", "What are you going to do at the weekend?"],
          ["Mats", "Jeg skal gå på tur på lørdag. Vil du bli med?", "I am going for a hike on Saturday. Would you like to come?"],
          ["Lina", "Ja, gjerne! Når skal vi møtes?", "Yes, I would love to! When shall we meet?"],
          ["Mats", "Passer det klokka ti?", "Does ten o’clock work for you?"]
        ],
        { title: "The future with skal", explanation: "Use skal + the infinitive without å for planned actions.", examples: ["Jeg skal jobbe.", "Vi skal møtes.", "Skal du bli med?"] },
        [
          ["Complete: Vi skal ___ på tur.", ["å gå", "går", "gå"], 2],
          ["What does ‘Vil du bli med?’ mean?", ["Would you like to come along?", "Where are you going?", "When are you leaving?"], 0],
          ["How do you ask whether six o’clock works?", ["Er klokka seks?", "Passer det klokka seks?", "Har du seks?"], 1]
        ],
        ["Say what you like doing in your free time.", "Suggest an activity for Saturday.", "Arrange a time and place to meet."],
        "Write a message to a friend: suggest an activity and arrange a day and time."
      )
    ]
  };
})();
