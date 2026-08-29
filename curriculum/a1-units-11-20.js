(function () {
  const makeUnit = (id, title, subtitle, minutes, goal, vocabulary, dialogue, grammar, quiz, speaking, writing) => ({
    id, title, subtitle, minutes, goal, vocabulary, dialogue, grammar, quiz, speaking, writing,
    audio: `audio/a1-${id}.mp3`
  });

  window.A1_COURSE.units.push(
    makeUnit("11", "På bussen", "Public transport", 45,
      "Buy a ticket, ask about stops and understand simple travel information.",
      [["en billett","a ticket","Jeg trenger en billett."],["en holdeplass","a stop","Bussen stopper på neste holdeplass."],["å gå av","to get off","Jeg går av i sentrum."],["å gå på","to get on","Vi går på bussen."],["neste","next","Neste stopp er Majorstuen."],["sentrum","city centre","Jeg skal til sentrum."],["å bytte","to change","Du må bytte buss."],["forsinket","delayed","Toget er ti minutter forsinket."]],
      [["Reisende","Unnskyld, går denne bussen til sentrum?","Excuse me, does this bus go to the city centre?"],["Sjåfør","Ja, men du må bytte ved rådhuset.","Yes, but you have to change at the town hall."],["Reisende","Hvor kjøper jeg billett?","Where do I buy a ticket?"],["Sjåfør","Du kan kjøpe den i appen eller på automaten.","You can buy it in the app or from the ticket machine."]],
      {title:"The modal verb må",explanation:"må expresses necessity or obligation and is followed by an infinitive without å.",examples:["Du må bytte buss.","Jeg må gå av her.","Vi må kjøpe billett."]},
      [["What does ‘gå av’ mean?",["to get on","to get off","to wait"],1],["Complete: Du må ___ buss.",["å bytte","bytter","bytte"],2],["Where can the ticket be bought?",["Only from the driver","In the app or from the machine","Only at the station"],1]],
      ["Ask whether the bus goes to the city centre.","Ask where you need to get off.","Say that the train is delayed."],
      "Write three-step directions for a journey by bus."
    ),
    makeUnit("12", "På jobb", "Work and colleagues", 45,
      "Describe your job, working hours and simple everyday responsibilities.",
      [["en jobb","a job","Jeg har en ny jobb."],["en kollega","a colleague","Kollegaen min heter Ida."],["en sjef","a manager / boss","Sjefen er på møte."],["en pause","a break","Vi tar pause klokka tolv."],["å hjelpe","to help","Kan du hjelpe meg?"],["å sende","to send","Jeg sender en e-post."],["et møte","a meeting","Vi har et møte i dag."],["ferdig","finished / ready","Jeg er ferdig klokka fire."]],
      [["Mia","Hei, jeg er ny her. Hvor kan jeg sitte?","Hello, I am new here. Where can I sit?"],["Erik","Velkommen! Du kan sitte ved siden av meg.","Welcome! You can sit next to me."],["Mia","Når tar vi lunsjpause?","When do we take our lunch break?"],["Erik","Vanligvis klokka halv tolv.","Usually at half past eleven."]],
      {title:"The modal verb kan",explanation:"kan expresses possibility or ability. The following verb is used without å.",examples:["Jeg kan hjelpe.","Kan du sende e-posten?","Vi kan ta pause nå."]},
      [["Who is a kollega?",["a customer","a colleague","a manager"],1],["Complete: Kan du ___ meg?",["hjelpe","hjelper","å hjelpe"],0],["When do they usually take a break?",["11:30","12:30","13:00"],0]],
      ["Say where you work.","Ask when the break is.","Ask a colleague for help."],
      "Write a short message to a new colleague with the working hours and break time."
    ),
    makeUnit("13", "På norskkurs", "Lessons and school", 45,
      "Take part in a simple lesson and ask for repetition or an explanation.",
      [["en lærer","a teacher","Læreren snakker norsk."],["en elev","a student / pupil","Elevene jobber sammen."],["en oppgave","an exercise / task","Oppgaven er vanskelig."],["et spørsmål","a question","Jeg har et spørsmål."],["å svare","to answer","Kan du svare?"],["å gjenta","to repeat","Kan du gjenta?"],["å forklare","to explain","Læreren forklarer ordet."],["å øve","to practise","Vi øver hver dag."]],
      [["Elev","Unnskyld, kan du gjenta spørsmålet?","Excuse me, can you repeat the question?"],["Lærer","Selvfølgelig. Hva gjør du i fritiden?","Of course. What do you do in your free time?"],["Elev","Hva betyr fritid?","What does fritid mean?"],["Lærer","Det er tiden når du ikke jobber eller går på skole.","It is the time when you are not working or at school."]],
      {title:"Question words",explanation:"Information questions often begin with hva, hvor, når, hvem or hvorfor.",examples:["Hva betyr det?","Hvor bor du?","Når begynner timen?"]},
      [["How do you ask someone to repeat?",["Kan du gjenta?","Kan du begynne?","Kan du skrive?"],0],["What does oppgave mean?",["break","exercise","answer"],1],["Which word means ‘who’?",["hvem","hvor","hva"],0]],
      ["Ask the teacher to repeat.","Ask what a word means.","Say that an exercise is difficult."],
      "Write three questions you could ask in a Norwegian lesson."
    ),
    makeUnit("14", "En avtale", "Appointments and calendars", 40,
      "Make, confirm and change a simple appointment.",
      [["en avtale","an appointment / agreement","Jeg har en avtale."],["ledig","available","Er du ledig på fredag?"],["opptatt","busy","Jeg er opptatt i morgen."],["å passe","to suit / work","Passer tirsdag?"],["å flytte","to move / reschedule","Kan vi flytte avtalen?"],["å avlyse","to cancel","Jeg må avlyse."],["tidlig","early","Det er for tidlig."],["senere","later","Kan vi møtes senere?"]],
      [["Kari","Hei, jeg har en avtale på torsdag klokka ni.","Hello, I have an appointment on Thursday at nine."],["Resepsjon","Ja, med doktor Nilsen.","Yes, with Doctor Nilsen."],["Kari","Kan jeg flytte den til fredag?","Can I move it to Friday?"],["Resepsjon","Vi har en ledig time klokka elleve. Passer det?","We have an available appointment at eleven. Does that work for you?"]],
      {title:"Prepositions of time",explanation:"Use på with days, i with months and klokka with a specific time.",examples:["på torsdag","i september","klokka elleve"]},
      [["What does avlyse mean?",["to confirm","to cancel","to delay"],1],["Complete: ___ fredag.",["På","I","Klokka"],0],["Which time is available?",["09:00","10:00","11:00"],2]],
      ["Make an appointment for Friday.","Ask to change the time.","Say that you are busy tomorrow."],
      "Write a message to move an appointment to another day and time."
    ),
    makeUnit("15", "Hos legen", "Health and the pharmacy", 50,
      "Describe basic symptoms and understand simple health advice.",
      [["syk","ill","Jeg er syk."],["vondt","pain / sore","Jeg har vondt i hodet."],["feber","a fever","Hun har feber."],["hoste","a cough","Jeg har sterk hoste."],["medisin","medicine","Ta denne medisinen."],["å hvile","to rest","Du må hvile."],["bedre","better","Jeg føler meg bedre."],["et apotek","a pharmacy","Apoteket ligger ved sykehuset."]],
      [["Lege","Hva kan jeg hjelpe deg med?","How can I help you?"],["Pasient","Jeg har vondt i halsen og litt feber.","I have a sore throat and a slight fever."],["Lege","Hvor lenge har du vært syk?","How long have you been ill?"],["Pasient","I tre dager. Jeg hoster også om natten.","For three days. I also cough at night."]],
      {title:"Jeg har vondt i…",explanation:"To describe pain, say jeg har vondt i and add the part of the body.",examples:["vondt i hodet","vondt i ryggen","vondt i halsen"]},
      [["How do you say ‘I have a headache’?",["Jeg er hodet.","Jeg har vondt i hodet.","Jeg føler hodet."],1],["What should you do when told to hvile?",["rest","eat","work"],0],["How many days has the patient been ill?",["two","three","four"],1]],
      ["Name two simple symptoms.","Ask where the pharmacy is.","Give the advice ‘you need to rest’."],
      "Write a short message to your employer saying that you are ill and cannot work."
    ),
    makeUnit("16", "Mat og matlaging", "Food and cooking", 45,
      "Talk about meals, ingredients and simple cooking instructions.",
      [["frokost","breakfast","Jeg spiser frokost."],["middag","dinner / main meal","Vi lager middag."],["en oppskrift","a recipe","Oppskriften er enkel."],["å kutte","to cut","Kutt grønnsakene."],["å koke","to boil","Kok potetene."],["å steke","to fry / roast","Stek fisken."],["salt","salt","Vi trenger litt salt."],["deilig","delicious","Maten er deilig."]],
      [["Anna","Hva skal vi lage til middag?","What shall we make for dinner?"],["Bo","Kanskje laks med poteter og grønnsaker?","Perhaps salmon with potatoes and vegetables?"],["Anna","God idé. Jeg kan kutte grønnsakene.","Good idea. I can cut the vegetables."],["Bo","Da koker jeg potetene og steker laksen.","Then I will boil the potatoes and cook the salmon."]],
      {title:"The imperative",explanation:"The simple imperative is usually formed by removing the final -e from the infinitive.",examples:["å kutte → Kutt!","å koke → Kok!","å steke → Stek!"]},
      [["Which word means recipe?",["middag","oppskrift","frokost"],1],["What is the imperative of å koke?",["Koker!","Kok!","Koke!"],1],["What are they going to cook?",["chicken","salmon","soup"],1]],
      ["Say what you eat for breakfast.","Describe a simple meal.","Give three cooking instructions."],
      "Write a very simple recipe with four ingredients and four steps."
    ),
    makeUnit("17", "På besøk", "Invitations and visits", 45,
      "Invite someone, accept or decline politely, and be a guest.",
      [["å invitere","to invite","Jeg vil invitere deg."],["et besøk","a visit","Vi får besøk."],["velkommen","welcome","Velkommen hjem til oss!"],["dessverre","unfortunately","Dessverre kan jeg ikke."],["å ta med","to bring along","Skal jeg ta med noe?"],["en gave","a gift","Dette er en liten gave."],["koselig","cosy / pleasant","Det var veldig koselig."],["takk for sist","thanks for last time","Takk for sist!"]],
      [["Emil","Har du lyst til å komme på middag på lørdag?","Would you like to come for dinner on Saturday?"],["Sofia","Ja, gjerne! Når skal jeg komme?","Yes, I would love to! What time should I come?"],["Emil","Kom gjerne rundt klokka sju.","Come at around seven."],["Sofia","Fint. Skal jeg ta med noe?","Great. Shall I bring anything?"]],
      {title:"Har du lyst til å…",explanation:"Use this expression for a friendly invitation or suggestion.",examples:["Har du lyst til å komme?","Har du lyst til å spise ute?","Har du lyst til å bli med?"]},
      [["What does dessverre mean?",["gladly","unfortunately","usually"],1],["How do you make a friendly invitation?",["Du kommer.","Har du lyst til å komme?","Kommer du alltid?"],1],["What does Sofia ask at the end?",["what to wear","whether she should bring anything","where Emil lives"],1]],
      ["Invite a friend for dinner.","Politely accept an invitation.","Decline and give a simple reason."],
      "Write an invitation to a small gathering with a day, time and address."
    ),
    makeUnit("18", "På telefonen", "Phone calls and messages", 40,
      "Begin a simple phone conversation and leave or understand short messages.",
      [["å ringe","to call","Jeg ringer deg senere."],["å svare","to answer","Han svarer ikke."],["en melding","a message","Kan du sende en melding?"],["et nummer","a number","Hva er nummeret ditt?"],["å vente","to wait","Vent litt, takk."],["opptatt","busy / engaged","Linjen er opptatt."],["å høre","to hear","Jeg hører deg ikke."],["tilbake","back","Jeg ringer tilbake."]],
      [["Nina","Hei, det er Nina. Kan jeg snakke med Ali?","Hello, this is Nina. Can I speak to Ali?"],["Resepsjon","Han er opptatt akkurat nå.","He is busy right now."],["Nina","Kan du be ham ringe meg tilbake?","Can you ask him to call me back?"],["Resepsjon","Ja. Hva er telefonnummeret ditt?","Yes. What is your telephone number?"]],
      {title:"Det er… on the phone",explanation:"On the phone, introduce yourself naturally with det er + your name.",examples:["Hei, det er Maria.","Det er Per fra jobben.","Kan jeg snakke med Anne?"]},
      [["How do you introduce yourself on the phone?",["Jeg heter på telefon.","Det er Nina.","Her bor Nina."],1],["What does ringe tilbake mean?",["call back","send a message","wait"],0],["Why does Nina not speak to Ali?",["the number is missing","he is busy","he does not work there"],1]],
      ["Introduce yourself on the phone.","Ask to speak to someone.","Ask someone to call you back."],
      "Write a short telephone message with your name, reason for calling and number."
    ),
    makeUnit("19", "På posten og i banken", "Everyday services", 45,
      "Ask for basic help at a post office or bank and provide simple information.",
      [["en pakke","a parcel","Jeg skal hente en pakke."],["å sende","to send","Jeg vil sende et brev."],["et brev","a letter","Brevet er til Hellas."],["legitimasjon","identification","Har du legitimasjon?"],["en konto","an account","Jeg vil åpne en konto."],["et kort","a card","Kortet mitt virker ikke."],["å signere","to sign","Signer her, takk."],["et skjema","a form","Fyll ut dette skjemaet."]],
      [["Kunde","Hei, jeg skal hente en pakke.","Hello, I am here to collect a parcel."],["Ansatt","Har du hentekoden og legitimasjon?","Do you have the collection code and identification?"],["Kunde","Ja, her er koden på telefonen min.","Yes, here is the code on my phone."],["Ansatt","Takk. Kan du signere her?","Thank you. Can you sign here?"]],
      {title:"Possessives with mitt and min",explanation:"Use min with en words and mitt with et words.",examples:["pakken min","kortet mitt","telefonen min"]},
      [["What is needed to collect the parcel?",["a code and identification","only money","a bank card"],0],["Which word goes with et kort?",["min","mitt","mine"],1],["What does signere mean?",["to complete","to sign","to send"],1]],
      ["Say that you want to collect a parcel.","Ask which documents are needed.","Say that your card is not working."],
      "Write the personal information that a simple form usually asks for."
    ),
    makeUnit("20", "På reise", "Hotels and travel", 50,
      "Check in, ask about facilities and handle a simple travel need.",
      [["en reservasjon","a reservation","Jeg har en reservasjon."],["et hotell","a hotel","Hotellet ligger i sentrum."],["et rom","a room","Rommet er i tredje etasje."],["en nøkkel","a key","Her er nøkkelen."],["frokost","breakfast","Frokost er inkludert."],["en heis","a lift / elevator","Heisen er til høyre."],["bagasje","luggage","Hvor kan jeg sette bagasjen?"],["å sjekke inn","to check in","Vi vil sjekke inn."]],
      [["Gjest","Hei, jeg har en reservasjon i navnet Papas.","Hello, I have a reservation under the name Papas."],["Resepsjonist","Ja, et dobbeltrom for to netter.","Yes, a double room for two nights."],["Gjest","Er frokost inkludert?","Is breakfast included?"],["Resepsjonist","Ja, den serveres fra sju til ti.","Yes, it is served from seven until ten."]],
      {title:"Ordinal numbers",explanation:"Floors and order use ordinal numbers such as første, andre and tredje.",examples:["første etasje","andre etasje","tredje etasje"]},
      [["How many nights is the reservation for?",["one","two","three"],1],["When is breakfast served?",["06:00–09:00","07:00–10:00","08:00–11:00"],1],["What does reservasjon mean?",["reservation","receipt","key"],0]],
      ["Say that you have a reservation.","Ask whether breakfast is included.","Ask where the lift is."],
      "Write a short request to a hotel for a room for two nights."
    )
  );
})();
