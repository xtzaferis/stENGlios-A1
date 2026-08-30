(function () {
  const unit = (id, cefr, title, subtitle, minutes, goal, vocabulary, dialogue, grammar, quiz, speaking, writing) => ({
    id, cefr, title, subtitle, minutes, goal, vocabulary, dialogue, grammar, quiz, speaking, writing,
    audio: `audio/en-${id}.mp3?v=2`
  });

  window.ENGLISH_COURSE = {
    level: "A2–B1",
    title: "Αγγλικά από το A2 στο B1",
    description: "Ένα ολοκληρωμένο πρόγραμμα 30 ενοτήτων για ελληνόφωνους που θέλουν να περάσουν από τη βασική επικοινωνία στην ανεξάρτητη χρήση των αγγλικών.",
    outcomes: [
      "Συμμετέχεις με αυτοπεποίθηση σε καθημερινές συζητήσεις",
      "Καταλαβαίνεις καθαρό προφορικό λόγο και πρακτικά κείμενα",
      "Αφηγείσαι εμπειρίες και εξηγείς σχέδια, απόψεις και προβλήματα",
      "Γράφεις οργανωμένα μηνύματα, email και σύντομα κείμενα επιπέδου B1"
    ],
    units: [
      unit("01", "A2", "Starting a conversation", "Γνωριμία και φυσική σύντομη συζήτηση", 45,
        "Να ξεκινάς, να συνεχίζεις και να κλείνεις μια απλή κοινωνική συζήτηση στα αγγλικά.",
        [
          ["How’s it going?", "Πώς πάει;", "Hi, Maria. How’s it going?"], ["by the way", "παρεμπιπτόντως", "By the way, I’m Daniel."],
          ["to meet", "γνωρίζω / συναντώ", "It’s nice to meet you."], ["originally", "αρχικά / ως καταγωγή", "I’m originally from Greece."],
          ["to move", "μετακομίζω", "I moved here last year."], ["neighbourhood", "γειτονιά", "Do you like the neighbourhood?"],
          ["quite", "αρκετά", "It’s quite quiet here."], ["See you around.", "Τα λέμε εδώ γύρω.", "It was nice talking to you. See you around!"]
        ],
        [
          ["Anna", "Hi, I don’t think we’ve met. I’m Anna.", "Γεια, νομίζω πως δεν έχουμε γνωριστεί. Είμαι η Άννα."],
          ["Ben", "Nice to meet you, Anna. I’m Ben. Are you new here?", "Χάρηκα, Άννα. Είμαι ο Μπεν. Είσαι καινούρια εδώ;"],
          ["Anna", "Yes, I moved here two weeks ago. I’m originally from Athens.", "Ναι, μετακόμισα εδώ πριν από δύο εβδομάδες. Κατάγομαι από την Αθήνα."],
          ["Ben", "Welcome! It’s a friendly neighbourhood. See you around.", "Καλώς ήρθες! Είναι φιλική γειτονιά. Τα λέμε."]
        ],
        { title: "Present simple και be", explanation: "Χρησιμοποίησε το present simple για σταθερές πληροφορίες και το be για ταυτότητα, καταγωγή και κατάσταση.", examples: ["I live near the centre.", "She works from home.", "We are new here."] },
        [
          ["Ποια φράση ξεκινά φυσικά μια γνωριμία;", ["I don’t think we’ve met.", "Give me your name.", "Who are you exactly?"], 0],
          ["Συμπλήρωσε: I ___ originally from Greece.", ["am", "do", "have"], 0],
          ["Τι σημαίνει neighbourhood;", ["γειτονιά", "κτίριο", "συνάδελφος"], 0]
        ],
        ["Συστήσου και πες από πού κατάγεσαι.", "Ρώτησε κάποιον αν είναι καινούριος στην περιοχή.", "Κλείσε ευγενικά τη συζήτηση."],
        "Γράψε έναν διάλογο έξι ατάκων ανάμεσα σε δύο νέους γείτονες."
      ),
      unit("02", "A2", "My everyday routine", "Ρουτίνα, συνήθειες και συχνότητα", 45,
        "Να περιγράφεις την καθημερινότητά σου και πόσο συχνά κάνεις κάτι.",
        [
          ["usually", "συνήθως", "I usually start work at nine."], ["hardly ever", "σχεδόν ποτέ", "I hardly ever drive to work."],
          ["to commute", "μετακινούμαι προς/από τη δουλειά", "She commutes by train."], ["shift", "βάρδια", "My morning shift starts at seven."],
          ["to manage", "καταφέρνω", "I manage to exercise after work."], ["chores", "δουλειές του σπιτιού", "I do my chores on Saturday."],
          ["during", "κατά τη διάρκεια", "I read during my lunch break."], ["routine", "ρουτίνα", "My routine changes at the weekend."]
        ],
        [
          ["Leo", "What does a typical weekday look like for you?", "Πώς είναι μια συνηθισμένη καθημερινή ημέρα για εσένα;"],
          ["Maya", "I usually get up at seven and commute by bus.", "Συνήθως σηκώνομαι στις επτά και πηγαίνω στη δουλειά με λεωφορείο."],
          ["Leo", "Do you ever exercise before work?", "Γυμνάζεσαι ποτέ πριν από τη δουλειά;"],
          ["Maya", "Hardly ever. I normally go for a walk in the evening.", "Σχεδόν ποτέ. Συνήθως πηγαίνω βόλτα το βράδυ."]
        ],
        { title: "Επιρρήματα συχνότητας", explanation: "Τα usually, often, sometimes και never μπαίνουν πριν από το κύριο ρήμα, αλλά μετά από το be.", examples: ["I often cook at home.", "She is usually early.", "We hardly ever take a taxi."] },
        [
          ["Πού μπαίνει το usually;", ["Πριν από το κύριο ρήμα", "Πάντα στο τέλος", "Πριν από το υποκείμενο"], 0],
          ["Τι σημαίνει commute;", ["κάνω διάλειμμα", "μετακινούμαι στη δουλειά", "δουλεύω από το σπίτι"], 1],
          ["Ποια πρόταση είναι σωστή;", ["I go often by bus.", "I often go by bus.", "Often I by bus go."], 1]
        ],
        ["Περιέγραψε το πρωινό σου.", "Πες δύο πράγματα που κάνεις συχνά και ένα που κάνεις σπάνια.", "Σύγκρινε καθημερινή ημέρα και Σαββατοκύριακο."],
        "Γράψε 70–90 λέξεις για τη συνηθισμένη ημέρα σου."
      ),
      unit("03", "A2", "A memorable weekend", "Παρελθοντικές εμπειρίες και αφήγηση", 50,
        "Να αφηγείσαι με σαφή σειρά τι συνέβη σε μια πρόσφατη εμπειρία.",
        [
          ["memorable", "αξέχαστος", "It was a memorable weekend."], ["suddenly", "ξαφνικά", "Suddenly, it started to rain."],
          ["to decide", "αποφασίζω", "We decided to stay."], ["to arrive", "φτάνω", "We arrived before noon."],
          ["crowded", "γεμάτος κόσμο", "The beach was crowded."], ["to spend", "περνώ χρόνο / ξοδεύω", "We spent the day outside."],
          ["luckily", "ευτυχώς", "Luckily, we found a café."], ["on the way", "καθ’ οδόν", "We stopped on the way home."]
        ],
        [
          ["Eva", "How was your weekend in Brighton?", "Πώς ήταν το Σαββατοκύριακό σου στο Μπράιτον;"],
          ["Chris", "Great! We arrived on Saturday morning and walked along the beach.", "Υπέροχο! Φτάσαμε το Σάββατο το πρωί και περπατήσαμε στην παραλία."],
          ["Eva", "Did the weather stay nice?", "Παρέμεινε καλός ο καιρός;"],
          ["Chris", "Not really. It suddenly rained, but luckily we found a lovely café.", "Όχι ακριβώς. Ξαφνικά έβρεξε, αλλά ευτυχώς βρήκαμε ένα υπέροχο καφέ."]
        ],
        { title: "Past simple", explanation: "Χρησιμοποίησε το past simple για ολοκληρωμένες ενέργειες σε συγκεκριμένο χρόνο στο παρελθόν.", examples: ["We arrived on Saturday.", "It started to rain.", "Did you enjoy the trip?"] },
        [
          ["Συμπλήρωσε: We ___ the day outside.", ["spend", "spent", "have spent"], 1],
          ["Ποια λέξη οργανώνει μια ξαφνική αλλαγή;", ["usually", "suddenly", "during"], 1],
          ["Ποια ερώτηση είναι σωστή;", ["Did you enjoyed it?", "Did you enjoy it?", "You did enjoy it?"], 1]
        ],
        ["Πες πού πήγες το προηγούμενο Σαββατοκύριακο.", "Αφηγήσου τρία γεγονότα με σωστή σειρά.", "Πρόσθεσε μια απρόσμενη αλλαγή με suddenly."],
        "Γράψε 80–100 λέξεις για ένα αξέχαστο Σαββατοκύριακο."
      ),
      unit("04", "A2", "Plans and arrangements", "Σχέδια, προβλέψεις και κανονισμένες συναντήσεις", 50,
        "Να ξεχωρίζεις πρόθεση, πρόβλεψη και κανονισμένο μελλοντικό σχέδιο.",
        [
          ["arrangement", "κανονισμένο σχέδιο", "We have an arrangement for Friday."], ["available", "διαθέσιμος", "Are you available tomorrow?"],
          ["to cancel", "ακυρώνω", "I need to cancel our meeting."], ["to reschedule", "μεταφέρω ραντεβού", "Can we reschedule for Monday?"],
          ["probably", "πιθανότατα", "It will probably rain."], ["definitely", "σίγουρα", "I’m definitely going to apply."],
          ["to expect", "περιμένω / αναμένω", "We expect to finish soon."], ["instead", "αντί γι’ αυτό", "Let’s meet online instead."]
        ],
        [
          ["Nina", "Are we still meeting after work tomorrow?", "Θα συναντηθούμε ακόμη μετά τη δουλειά αύριο;"],
          ["Tom", "I’m afraid I have to cancel. I’m seeing a client at six.", "Φοβάμαι ότι πρέπει να ακυρώσω. Θα δω έναν πελάτη στις έξι."],
          ["Nina", "No problem. Shall we reschedule for Thursday?", "Κανένα πρόβλημα. Να το μεταφέρουμε για την Πέμπτη;"],
          ["Tom", "Thursday works. I’ll send you the details later.", "Η Πέμπτη βολεύει. Θα σου στείλω τις λεπτομέρειες αργότερα."]
        ],
        { title: "Future forms", explanation: "Χρησιμοποίησε present continuous για κανονισμένα σχέδια, going to για πρόθεση και will για αυθόρμητη απόφαση ή πρόβλεψη.", examples: ["I’m meeting Sara at six.", "I’m going to study tonight.", "I’ll call you later."] },
        [
          ["Ποια μορφή δείχνει κανονισμένη συνάντηση;", ["I meet Sara tomorrow.", "I’m meeting Sara tomorrow.", "I have met Sara tomorrow."], 1],
          ["Τι σημαίνει reschedule;", ["επιβεβαιώνω", "μεταφέρω σε άλλο χρόνο", "καθυστερώ λίγο"], 1],
          ["Συμπλήρωσε: I think it ___ rain later.", ["will", "is", "did"], 0]
        ],
        ["Πες ένα κανονισμένο σχέδιο για αυτή την εβδομάδα.", "Πες μια πρόθεσή σου για τον επόμενο μήνα.", "Μετέφερε ευγενικά ένα ραντεβού."],
        "Γράψε ένα σύντομο μήνυμα που ακυρώνει και μεταφέρει μια συνάντηση."
      ),
      unit("05", "A2", "Eating out", "Παραγγελία, προτιμήσεις και προβλήματα σε εστιατόριο", 45,
        "Να παραγγέλνεις, να ζητάς πληροφορίες και να διαχειρίζεσαι ευγενικά ένα απλό πρόβλημα.",
        [
          ["starter", "ορεκτικό", "We shared a starter."], ["main course", "κύριο πιάτο", "The main course was excellent."],
          ["side dish", "συνοδευτικό", "Does it come with a side dish?"], ["allergic", "αλλεργικός", "I’m allergic to nuts."],
          ["to recommend", "προτείνω", "What do you recommend?"], ["medium", "μέτρια ψημένο", "I’d like the steak medium."],
          ["bill", "λογαριασμός", "Could we have the bill, please?"], ["separate", "χωριστός", "Can we pay separately?"]
        ],
        [
          ["Server", "Are you ready to order?", "Είστε έτοιμοι να παραγγείλετε;"],
          ["Guest", "Almost. Is the soup suitable for vegetarians?", "Σχεδόν. Είναι η σούπα κατάλληλη για χορτοφάγους;"],
          ["Server", "Yes, it is. I’d also recommend the grilled vegetables.", "Ναι. Θα πρότεινα επίσης τα ψητά λαχανικά."],
          ["Guest", "Great. I’ll have the soup and the vegetables, please.", "Ωραία. Θα πάρω τη σούπα και τα λαχανικά, παρακαλώ."]
        ],
        { title: "Countable και uncountable nouns", explanation: "Χρησιμοποίησε many/few με μετρήσιμα και much/little με μη μετρήσιμα ουσιαστικά.", examples: ["a few olives", "a little salt", "How much water?", "How many dishes?"] },
        [
          ["Συμπλήρωσε: Could I have ___ water?", ["a few", "a little", "many"], 1],
          ["Τι λες για αλλεργία;", ["I’m allergic to nuts.", "Nuts are allergic to me.", "I have allergy nuts."], 0],
          ["Ποια είναι ευγενική παραγγελία;", ["Bring the soup.", "I’ll have the soup, please.", "I want soup now."], 1]
        ],
        ["Ζήτησε πρόταση από τον σερβιτόρο.", "Πες μια διατροφική προτίμηση ή αλλεργία.", "Ζήτησε να πληρώσετε χωριστά."],
        "Γράψε έναν διάλογο σε εστιατόριο που περιλαμβάνει παραγγελία και μία ειδική ανάγκη."
      ),
      unit("06", "A2", "Home and neighbourhood", "Κατοικία, γείτονες και καθημερινά προβλήματα", 50,
        "Να περιγράφεις τον χώρο σου και να αναφέρεις ευγενικά ένα πρόβλημα κατοικίας.",
        [
          ["landlord", "ιδιοκτήτης κατοικίας", "I called the landlord."], ["tenant", "ενοικιαστής", "The tenant pays monthly rent."],
          ["furnished", "επιπλωμένος", "The flat is fully furnished."], ["heating", "θέρμανση", "The heating isn’t working."],
          ["leak", "διαρροή", "There is a leak under the sink."], ["to repair", "επισκευάζω", "Can someone repair the window?"],
          ["nearby", "κοντά", "There is a supermarket nearby."], ["convenient", "βολικός", "The location is very convenient."]
        ],
        [
          ["Tenant", "Hi, I’m calling about a problem in the bathroom.", "Γεια, τηλεφωνώ για ένα πρόβλημα στο μπάνιο."],
          ["Landlord", "What seems to be the problem?", "Ποιο φαίνεται να είναι το πρόβλημα;"],
          ["Tenant", "There’s a leak under the sink, and it’s getting worse.", "Υπάρχει διαρροή κάτω από τον νιπτήρα και χειροτερεύει."],
          ["Landlord", "I’ll ask a plumber to come tomorrow morning.", "Θα ζητήσω από έναν υδραυλικό να έρθει αύριο το πρωί."]
        ],
        { title: "There is / there are και relative clauses", explanation: "Χρησιμοποίησε there is/are για ύπαρξη και who/which/that για να προσθέσεις πληροφορία.", examples: ["There is a leak.", "There are two bedrooms.", "The neighbour who lives upstairs is friendly."] },
        [
          ["Συμπλήρωσε: There ___ two shops nearby.", ["is", "are", "be"], 1],
          ["Ποιος επισκευάζει σωλήνες;", ["a plumber", "a tenant", "a neighbour"], 0],
          ["Ποια πρόταση είναι σωστή;", ["The flat which I rent is small.", "The flat who I rent is small.", "The flat where I rent it is small."], 0]
        ],
        ["Περιέγραψε το σπίτι και τη γειτονιά σου.", "Ανάφερε ένα πρόβλημα με σαφήνεια.", "Ζήτησε πότε μπορεί να γίνει επισκευή."],
        "Γράψε email 80 λέξεων σε ιδιοκτήτη για ένα πρόβλημα στο σπίτι."
      ),
      unit("07", "A2", "Getting around", "Μετακινήσεις, οδηγίες και καθυστερήσεις", 45,
        "Να ζητάς λεπτομερείς οδηγίες και να καταλαβαίνεις βασικές ανακοινώσεις μετακίνησης.",
        [
          ["platform", "αποβάθρα", "The train leaves from platform six."], ["delay", "καθυστέρηση", "There is a twenty-minute delay."],
          ["direct", "απευθείας", "Is there a direct bus?"], ["to change", "αλλάζω μέσο", "You need to change at Victoria."],
          ["junction", "διασταύρωση", "Turn left at the junction."], ["opposite", "απέναντι", "The bank is opposite the station."],
          ["towards", "προς", "Walk towards the bridge."], ["to miss", "χάνω / δεν προλαβαίνω", "I missed the last train."]
        ],
        [
          ["Traveller", "Excuse me, is this the right platform for Oxford?", "Συγγνώμη, είναι αυτή η σωστή αποβάθρα για την Οξφόρδη;"],
          ["Staff", "Yes, but the 10:15 train is delayed by twenty minutes.", "Ναι, αλλά το τρένο των 10:15 έχει καθυστέρηση είκοσι λεπτών."],
          ["Traveller", "Do I need to change anywhere?", "Χρειάζεται να αλλάξω κάπου;"],
          ["Staff", "No, it’s a direct service from platform four.", "Όχι, είναι απευθείας δρομολόγιο από την αποβάθρα τέσσερα."]
        ],
        { title: "Prepositions of movement", explanation: "Τα to, towards, through, across και past περιγράφουν κατεύθυνση και πορεία.", examples: ["Go across the road.", "Walk past the bank.", "Drive through the tunnel.", "Head towards the station."] },
        [
          ["Τι σημαίνει direct service;", ["δρομολόγιο χωρίς αλλαγή", "γρήγορο ταξί", "καθυστερημένο τρένο"], 0],
          ["Συμπλήρωσε: Walk ___ the bridge.", ["towards", "during", "between"], 0],
          ["Ποια φράση ρωτά για αλλαγή;", ["Do I need to change?", "Do I need a delay?", "Do I change the platform?"] ,0]
        ],
        ["Ρώτησε από ποια αποβάθρα φεύγει το τρένο.", "Εξήγησε μια απλή διαδρομή με τέσσερα βήματα.", "Πες ότι έχασες το τελευταίο λεωφορείο."],
        "Γράψε οδηγίες από έναν σταθμό προς ένα ξενοδοχείο."
      ),
      unit("08", "A2", "Shopping choices", "Αγορές, συγκρίσεις και επιστροφές", 50,
        "Να συγκρίνεις προϊόντα και να ζητάς αλλαγή ή επιστροφή χρημάτων.",
        [
          ["receipt", "απόδειξη", "Do you have the receipt?"], ["refund", "επιστροφή χρημάτων", "I’d like a refund."],
          ["to exchange", "αλλάζω προϊόν", "Can I exchange this shirt?"], ["faulty", "ελαττωματικός", "The charger is faulty."],
          ["worth", "αξίζει", "It’s worth the extra money."], ["affordable", "οικονομικά προσιτός", "This model is more affordable."],
          ["reliable", "αξιόπιστος", "Which brand is more reliable?"], ["to fit", "ταιριάζει σε μέγεθος", "These shoes don’t fit."]
        ],
        [
          ["Customer", "I bought these headphones yesterday, but the left side doesn’t work.", "Αγόρασα αυτά τα ακουστικά χθες, αλλά η αριστερή πλευρά δεν λειτουργεί."],
          ["Assistant", "I’m sorry about that. Do you have the receipt?", "Λυπάμαι γι’ αυτό. Έχετε την απόδειξη;"],
          ["Customer", "Yes. Could I exchange them for a different model?", "Ναι. Θα μπορούσα να τα αλλάξω με διαφορετικό μοντέλο;"],
          ["Assistant", "Of course. This one is slightly more expensive, but it’s more reliable.", "Βεβαίως. Αυτό είναι λίγο ακριβότερο, αλλά είναι πιο αξιόπιστο."]
        ],
        { title: "Comparatives και superlatives", explanation: "Χρησιμοποίησε -er ή more για σύγκριση και -est ή most για υπερθετικό βαθμό.", examples: ["cheaper than", "more reliable", "the easiest option", "the most affordable model"] },
        [
          ["Συμπλήρωσε: This model is ___ reliable.", ["more", "most", "many"], 0],
          ["Τι ζητάς με refund;", ["επισκευή", "επιστροφή χρημάτων", "έκπτωση"], 1],
          ["Ποια πρόταση είναι σωστή;", ["It is more cheap.", "It is cheaper.", "It is cheapest than."], 1]
        ],
        ["Σύγκρινε δύο προϊόντα.", "Εξήγησε γιατί επιστρέφεις ένα προϊόν.", "Ζήτησε ευγενικά αλλαγή ή επιστροφή χρημάτων."],
        "Γράψε αξιολόγηση 80–100 λέξεων που συγκρίνει δύο προϊόντα."
      ),
      unit("09", "A2", "Health and wellbeing", "Συμπτώματα, συμβουλές και υγιεινές συνήθειες", 50,
        "Να περιγράφεις συμπτώματα και να δίνεις ή να καταλαβαίνεις απλές συμβουλές υγείας.",
        [
          ["symptom", "σύμπτωμα", "What symptoms do you have?"], ["sore", "πονεμένος", "I have a sore throat."],
          ["dizzy", "ζαλισμένος", "I feel a little dizzy."], ["appointment", "ραντεβού", "I’d like to book an appointment."],
          ["painkiller", "παυσίπονο", "Take a painkiller if necessary."], ["to recover", "αναρρώνω", "It took a week to recover."],
          ["to avoid", "αποφεύγω", "Try to avoid heavy meals."], ["wellbeing", "ευεξία", "Sleep is important for wellbeing."]
        ],
        [
          ["Doctor", "How long have you had these symptoms?", "Πόσο καιρό έχεις αυτά τα συμπτώματα;"],
          ["Patient", "I’ve had a sore throat since Monday, and I feel tired.", "Έχω πονόλαιμο από τη Δευτέρα και νιώθω κουρασμένος."],
          ["Doctor", "Have you had a fever?", "Είχες πυρετό;"],
          ["Patient", "Only a slight one yesterday. It’s better today.", "Μόνο λίγο χθες. Είναι καλύτερα σήμερα."]
        ],
        { title: "Present perfect με for και since", explanation: "Χρησιμοποίησε present perfect για κατάσταση που άρχισε στο παρελθόν και συνεχίζεται τώρα. for + διάρκεια, since + αρχικό σημείο.", examples: ["I’ve felt ill for three days.", "She has had a cough since Monday.", "Have you taken anything?"] },
        [
          ["Συμπλήρωσε: I’ve felt tired ___ Monday.", ["for", "since", "during"], 1],
          ["Τι σημαίνει dizzy;", ["ζαλισμένος", "πεινασμένος", "αλλεργικός"], 0],
          ["Ποια πρόταση είναι σωστή;", ["I have this pain for two days.", "I’ve had this pain for two days.", "I had this pain since two days."], 1]
        ],
        ["Περιέγραψε δύο συμπτώματα.", "Πες πόσο καιρό τα έχεις.", "Δώσε τρεις απλές συμβουλές για ξεκούραση και ανάρρωση."],
        "Γράψε μήνυμα σε γιατρό με συμπτώματα, διάρκεια και αίτημα για ραντεβού."
      ),
      unit("10", "A2", "At work", "Καθήκοντα, συνεργασία και ευγενικά αιτήματα", 50,
        "Να περιγράφεις τον ρόλο σου και να ζητάς ή να προσφέρεις βοήθεια στην εργασία.",
        [
          ["task", "εργασία / καθήκον", "I need to finish this task."], ["deadline", "προθεσμία", "The deadline is Friday."],
          ["to be responsible for", "είμαι υπεύθυνος για", "I’m responsible for customer emails."], ["to attend", "παρευρίσκομαι", "She attends the weekly meeting."],
          ["to deal with", "διαχειρίζομαι", "He deals with technical problems."], ["colleague", "συνάδελφος", "Ask a colleague for help."],
          ["to cover", "καλύπτω βάρδια/καθήκον", "Can you cover my shift?"], ["feedback", "ανατροφοδότηση", "Thanks for the helpful feedback."]
        ],
        [
          ["Manager", "Could you finish the report by Thursday afternoon?", "Θα μπορούσες να ολοκληρώσεις την αναφορά έως την Πέμπτη το απόγευμα;"],
          ["Employee", "I can finish most of it, but I may need help with the final section.", "Μπορώ να ολοκληρώσω το μεγαλύτερο μέρος, αλλά ίσως χρειαστώ βοήθεια με την τελευταία ενότητα."],
          ["Manager", "That’s fine. Ask Lena to work on it with you.", "Εντάξει. Ζήτησε από τη Λένα να δουλέψει μαζί σου."],
          ["Employee", "Great. I’ll send you a draft tomorrow morning.", "Ωραία. Θα σου στείλω ένα προσχέδιο αύριο το πρωί."]
        ],
        { title: "Can, could και may", explanation: "Χρησιμοποίησε can για ικανότητα, could για ευγενικό αίτημα και may/might για πιθανότητα.", examples: ["I can finish it today.", "Could you help me?", "I may need more time."] },
        [
          ["Ποια είναι η πιο ευγενική ερώτηση;", ["Help me now.", "Could you help me?", "You can help."], 1],
          ["Τι σημαίνει deadline;", ["διάλειμμα", "προθεσμία", "βάρδια"], 1],
          ["Συμπλήρωσε: I ___ need more time.", ["may", "did", "am"], 0]
        ],
        ["Περιέγραψε τις κύριες αρμοδιότητές σου.", "Ζήτησε βοήθεια για μια εργασία.", "Πες τι μπορείς να ολοκληρώσεις και μέχρι πότε."],
        "Γράψε επαγγελματικό email 90 λέξεων για πρόοδο, δυσκολία και επόμενο βήμα."
      )
    ]
  };
})();
