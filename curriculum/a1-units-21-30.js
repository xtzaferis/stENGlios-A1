(function () {
  const makeUnit = (id, title, subtitle, minutes, goal, vocabulary, dialogue, grammar, quiz, speaking, writing) => ({
    id, title, subtitle, minutes, goal, vocabulary, dialogue, grammar, quiz, speaking, writing,
    audio: `audio/a1-${id}.mp3`
  });

  window.A1_COURSE.units.push(
    makeUnit("21", "Hva gjorde du?", "Yesterday and the weekend", 50,
      "Give a very simple account of what you did in the recent past.",
      [["i går","yesterday","I går var jeg hjemme."],["forrige helg","last weekend","Forrige helg besøkte vi venner."],["å besøke","to visit","Jeg besøkte familien."],["å se","to see","Vi så en film."],["å spise","to eat","Hun spiste pizza."],["å være","to be","Det var hyggelig."],["å gjøre","to do","Hva gjorde du?"],["etterpå","afterwards","Etterpå gikk vi hjem."]],
      [["Lea","Hva gjorde du i helgen?","What did you do at the weekend?"],["Tom","På lørdag besøkte jeg en venn, og vi så en film.","On Saturday I visited a friend and we watched a film."],["Lea","Hva gjorde du på søndag?","What did you do on Sunday?"],["Tom","Jeg var hjemme og laget middag.","I was at home and made dinner."]],
      {title:"The simple past",explanation:"Many verbs take -et or -te, while common verbs often have irregular forms.",examples:["besøke → besøkte","lage → laget","være → var"]},
      [["What is the past tense of være?",["er","var","vært"],1],["What did Tom do on Saturday?",["worked","visited a friend","travelled"],1],["What does etterpå mean?",["before","now","afterwards"],2]],
      ["Say what you did yesterday.","Describe last weekend.","Use var, så and spiste."],
      "Write five simple sentences about what you did last weekend."
    ),
    makeUnit("22", "Planer framover", "Plans for the future", 45,
      "Talk about plans for next week and simple wishes.",
      [["neste uke","next week","Neste uke skal jeg reise."],["å planlegge","to plan","Vi planlegger ferien."],["å lære","to learn","Jeg vil lære norsk."],["å begynne","to begin","Hun skal begynne på kurs."],["å håpe","to hope","Jeg håper det blir fint."],["snart","soon","Vi sees snart."],["framtid","the future","Hva vil du gjøre i framtiden?"],["en drøm","a dream","Det er en stor drøm."]],
      [["Iris","Hva skal du gjøre neste uke?","What are you going to do next week?"],["Noah","Jeg skal begynne på et nytt norskkurs.","I am going to start a new Norwegian course."],["Iris","Så fint! Hva vil du lære?","That is great! What do you want to learn?"],["Noah","Jeg vil snakke bedre og forstå kollegene mine.","I want to speak better and understand my colleagues."]],
      {title:"Skal and vil",explanation:"skal expresses a specific plan. vil expresses a wish or intention.",examples:["Jeg skal reise på fredag.","Jeg vil lære mer.","Vi skal møtes snart."]},
      [["Which word expresses a specific plan?",["skal","vil","har"],0],["What does Noah want to improve?",["writing only","speaking and understanding","mathematics"],1],["What does snart mean?",["slowly","soon","yesterday"],1]],
      ["Say what you are going to do next week.","Say what you want to learn.","Talk about one simple dream."],
      "Write five sentences with skal and vil about your plans and wishes."
    ),
    makeUnit("23", "Hva liker du?", "Preferences and comparisons", 45,
      "Express what you like and make very simple comparisons.",
      [["å like","to like","Jeg liker kaffe."],["å elske","to love","Hun elsker musikk."],["å foretrekke","to prefer","Jeg foretrekker te."],["best","best / most","Jeg liker sommeren best."],["bedre","better","Denne boka er bedre."],["større","larger","Oslo er større enn Bergen."],["mindre","smaller / less","Jeg vil ha en mindre kopp."],["enn","than","Te er billigere enn kaffe."]],
      [["Ada","Liker du best kaffe eller te?","Do you prefer coffee or tea?"],["Leo","Jeg foretrekker kaffe, men jeg drikker også te.","I prefer coffee, but I also drink tea."],["Ada","Jeg synes te er bedre om kvelden.","I think tea is better in the evening."],["Leo","Ja, og kaffe er bedre om morgenen.","Yes, and coffee is better in the morning."]],
      {title:"Simple comparisons",explanation:"Use bedre, større or mindre and add enn when comparing two things.",examples:["bedre enn","større enn","mindre enn"]},
      [["What does foretrekke mean?",["to forget","to prefer","to compare"],1],["Complete: Oslo er større ___ Bergen.",["som","enn","med"],1],["What does Leo prefer?",["coffee","tea","water"],0]],
      ["Say which drink you prefer.","Compare two cities.","Say which season you like best."],
      "Write about two things you prefer and make three simple comparisons."
    ),
    makeUnit("24", "Et lite problem", "Problems and help", 50,
      "Explain a simple problem and ask for specific help.",
      [["et problem","a problem","Jeg har et problem."],["ødelagt","broken","Telefonen er ødelagt."],["å virke","to work / function","Kortet virker ikke."],["å miste","to lose","Jeg har mistet nøklene."],["å glemme","to forget","Hun glemte vesken."],["hjelp","help","Jeg trenger hjelp."],["å reparere","to repair","Kan dere reparere den?"],["heldigvis","fortunately","Heldigvis fant vi den."]],
      [["Kunde","Hei, telefonen min virker ikke.","Hello, my phone is not working."],["Ansatt","Hva er problemet?","What is the problem?"],["Kunde","Skjermen er svart, og jeg kan ikke starte den.","The screen is black and I cannot start it."],["Ansatt","Vi kan se på den. Har du kvitteringen?","We can take a look at it. Do you have the receipt?"]],
      {title:"Negation with ikke",explanation:"ikke usually comes after the finite verb in a simple main clause.",examples:["Den virker ikke.","Jeg kan ikke starte den.","Hun finner ikke nøklene."]},
      [["Where does ikke go in a simple main clause?",["before the subject","after the finite verb","always at the end"],1],["What problem does the phone have?",["it has no sound","the screen is black","the camera is missing"],1],["What does reparere mean?",["to replace","to sell","to repair"],2]],
      ["Say that your card is not working.","Say that you have lost your keys.","Ask someone to repair something."],
      "Write a message to a landlord about a simple problem that needs repairing."
    ),
    makeUnit("25", "Norge rundt", "Norway, geography and culture", 50,
      "Give simple information about Norway, places, seasons and activities.",
      [["et land","a country","Norge er et langt land."],["en by","a city","Bergen er en by."],["et fjell","a mountain","Fjellet er høyt."],["en fjord","a fjord","Norge har mange fjorder."],["nord","north","Tromsø ligger i nord."],["sør","south","Kristiansand ligger i sør."],["en årstid","a season","Vinteren er en kald årstid."],["nasjonaldag","national day","17. mai er Norges nasjonaldag."]],
      [["Lærer","Hva vet dere om Norge?","What do you know about Norway?"],["Elev","Norge ligger i Nord-Europa og har mange fjorder.","Norway is in Northern Europe and has many fjords."],["Lærer","Bra. Hva heter hovedstaden?","Good. What is the capital called?"],["Elev","Hovedstaden heter Oslo.","The capital is called Oslo."]],
      {title:"Plural nouns",explanation:"Many en nouns take -er in the indefinite plural. Some short words do not change.",examples:["en fjord → fjorder","en by → byer","et fjell → fjell"]},
      [["What is the capital?",["Bergen","Oslo","Tromsø"],1],["What is the plural of fjord?",["fjorder","fjordene","fjords"],0],["Where is Tromsø?",["in the south","in the north","in the west"],1]],
      ["Give three facts about Norway.","Describe one Norwegian season.","Say where a city is."],
      "Write six simple sentences about Norway or your country."
    ),
    makeUnit("26", "Når noe skjer", "Safety and emergencies", 50,
      "Ask for immediate help and give basic information in an emergency.",
      [["akutt","urgent","Det er akutt."],["en ulykke","an accident","Det har skjedd en ulykke."],["politi","police","Ring politiet."],["ambulanse","an ambulance","Vi trenger ambulanse."],["brann","a fire","Det er brann i huset."],["en adresse","an address","Hva er adressen?"],["farlig","dangerous","Det er farlig her."],["rolig","calm","Prøv å være rolig."]],
      [["Operatør","Nødtelefonen. Hva har skjedd?","Emergency services. What has happened?"],["Innringeren","Det har skjedd en sykkelulykke. En person er skadet.","There has been a bicycle accident. One person is injured."],["Operatør","Hva er adressen?","What is the address?"],["Innringeren","Vi er i Parkveien 12, ved bussholdeplassen.","We are at 12 Parkveien, by the bus stop."]],
      {title:"The present perfect with har",explanation:"har + a past participle describes something that happened and is important now.",examples:["Det har skjedd en ulykke.","Jeg har mistet telefonen.","Hun har falt."]},
      [["Which information does the operator ask for?",["age","address","occupation"],1],["What happened?",["a fire","a bicycle accident","a theft"],1],["Complete: Det har ___ en ulykke.",["skjer","skjedde","skjedd"],2]],
      ["Say that you need an ambulance.","Give an address clearly.","Say what happened in one simple sentence."],
      "Write the essential information to give during an emergency call."
    ),
    makeUnit("27", "Digital hverdag", "The internet and digital life", 45,
      "Talk about basic digital actions and understand simple login instructions.",
      [["et passord","a password","Jeg har glemt passordet."],["å logge inn","to log in","Jeg kan ikke logge inn."],["en nettside","a website","Åpne nettsiden."],["å laste ned","to download","Last ned appen."],["å trykke","to press / click","Trykk på knappen."],["en lenke","a link","Jeg sender en lenke."],["internett","the internet","Internett virker ikke."],["trygg","safe","Er denne siden trygg?"]],
      [["Bruker","Hei, jeg kan ikke logge inn på nettsiden.","Hello, I cannot log in to the website."],["Support","Har du prøvd å lage et nytt passord?","Have you tried creating a new password?"],["Bruker","Nei. Hvor gjør jeg det?","No. Where do I do that?"],["Support","Trykk på lenken som heter Glemt passord.","Click the link called Forgotten password."]],
      {title:"Har du prøvd å…",explanation:"This structure asks whether someone has already tried a possible solution.",examples:["Har du prøvd å logge inn?","Har du prøvd å starte på nytt?","Jeg har prøvd."]},
      [["What has the user forgotten?",["the link","the password","the address"],1],["What does trykke mean?",["to press","to download","to close"],0],["Which sentence is correct?",["Har du prøvd logge inn?","Har du prøvd å logge inn?","Har prøver du å logge inn?"],1]],
      ["Say that you cannot log in.","Give two simple digital instructions.","Ask whether a website is safe."],
      "Write four simple steps for changing a password."
    ),
    makeUnit("28", "I nabolaget", "Neighbours and the community", 45,
      "Communicate politely with neighbours and talk about shared matters.",
      [["en nabo","a neighbour","Naboen min er hyggelig."],["et nabolag","a neighbourhood","Vi bor i et rolig nabolag."],["støy","noise","Det er mye støy."],["søppel","rubbish / trash","Hvor kaster vi søppel?"],["en oppgang","a shared entrance / stairwell","Oppgangen må være ren."],["felles","shared / common","Vi har en felles hage."],["å låne","to borrow","Kan jeg låne en stol?"],["å forstyrre","to disturb","Beklager at jeg forstyrrer."]],
      [["Nabo","Hei, beklager at jeg forstyrrer.","Hello, sorry to disturb you."],["Beboer","Det går bra. Hva gjelder det?","That is all right. What is it about?"],["Nabo","Vi skal ha besøk på lørdag. Det kan bli litt musikk.","We are having guests on Saturday. There may be some music."],["Beboer","Takk for at du sier fra.","Thank you for letting me know."]],
      {title:"Beklager at…",explanation:"Use this expression for a polite apology before explaining something.",examples:["Beklager at jeg forstyrrer.","Beklager at jeg er sen.","Beklager at det er støy."]},
      [["Why does the neighbour speak to the resident?",["there will be guests and music","they want to move","they lost their keys"],0],["What does låne mean?",["to borrow","to buy","to throw away"],0],["How do you apologise for being late?",["Beklager at jeg er sen.","Takk for at jeg er sen.","Jeg liker å være sen."],0]],
      ["Introduce yourself to a new neighbour.","Politely warn someone about possible noise.","Ask where to throw away the rubbish."],
      "Write a polite note to the neighbours about a small gathering."
    ),
    makeUnit("29", "En dag i Norge", "A complete everyday scenario", 55,
      "Combine your A1 skills across a full day of everyday activities.",
      [["først","first","Først spiser jeg frokost."],["så","then","Så tar jeg bussen."],["etter","after","Etter jobb handler jeg."],["til slutt","finally","Til slutt går jeg hjem."],["travelt","busy","Det er en travel dag."],["å rekke","to catch / make it in time","Jeg rekker bussen."],["å hente","to collect / pick up","Jeg henter en pakke."],["hjemme","at home","Jeg er hjemme klokka seks."]],
      [["Maja","I dag har jeg mye å gjøre.","I have a lot to do today."],["Ola","Hva skal du gjøre?","What are you going to do?"],["Maja","Først skal jeg på jobb. Etterpå skal jeg hente en pakke og kjøpe mat.","First I am going to work. Afterwards I will collect a parcel and buy food."],["Ola","Det blir en travel dag. Lykke til!","It is going to be a busy day. Good luck!"]],
      {title:"Connecting sentences",explanation:"først, så, etterpå and til slutt put actions in a clear sequence.",examples:["Først står jeg opp.","Så spiser jeg.","Til slutt går jeg hjem."]},
      [["What will Maja do first?",["buy food","go to work","collect a parcel"],1],["Which expression means ‘finally’?",["først","etter","til slutt"],2],["What does en travel dag mean?",["a quiet day","a busy day","a free day"],1]],
      ["Describe a day in four steps.","Say which journeys and shopping tasks you do.","Use først, så and til slutt."],
      "Write eight sentences about one complete day in Norway."
    ),
    makeUnit("30", "A1-målet", "Final review and assessment", 60,
      "Show that you can handle basic personal and everyday situations at A1 level.",
      [["å presentere","to introduce / present","Jeg kan presentere meg."],["å beskrive","to describe","Jeg beskriver familien min."],["å spørre","to ask","Jeg kan spørre om hjelp."],["å forstå","to understand","Jeg forstår enkle beskjeder."],["å fortelle","to tell","Jeg forteller om dagen min."],["å klare","to manage","Jeg klarer meg på norsk."],["å huske","to remember","Jeg husker ordene."],["stolt","proud","Jeg er stolt av framgangen min."]],
      [["Lærer","Kan du fortelle litt om deg selv?","Can you tell me a little about yourself?"],["Elev","Jeg heter Maria, kommer fra Hellas og bor i Stavanger.","My name is Maria, I come from Greece and I live in Stavanger."],["Lærer","Hva gjør du i hverdagen?","What do you do in your everyday life?"],["Elev","Jeg jobber på hotell, lærer norsk og går ofte tur med venner.","I work at a hotel, learn Norwegian and often go for walks with friends."]],
      {title:"Review of sentence structure",explanation:"In a simple main clause, the finite verb is in second position—even when the sentence begins with a time expression.",examples:["Jeg jobber i dag.","I dag jobber jeg.","Etter jobb handler jeg."]},
      [["Which sentence has the correct word order?",["I dag jeg jobber.","I dag jobber jeg.","I dag jobbe jeg."],1],["What does klare mean?",["to manage","to forget","to ask"],0],["Which skill does the learner demonstrate?",["introducing themselves and describing everyday life","discussing complex politics","writing an academic paper"],0]],
      ["Give a one-minute introduction about yourself.","Describe a picture or an everyday place.","Ask for information and answer three simple questions."],
      "Write 60–80 words: who you are, where you live, what you do and what you are planning."
    )
  );
})();
