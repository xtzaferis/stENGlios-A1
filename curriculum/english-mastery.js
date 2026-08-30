(function () {
  const pronunciation = [
    ["/h/ και φυσικός χαιρετισμός","Το αγγλικό h είναι ελαφρύς αέρας, όχι ελληνικό χ. Σύνδεσε τις λέξεις χωρίς να τις λες γράμμα-γράμμα.",["Hi, how’s it going?","I’m originally from Greece.","See you around."]],
    ["Τελικό -s","Το -s ακούγεται /s/, /z/ ή /ɪz/. Άκου τη διαφορά και επανάλαβε ολόκληρη τη φράση.",["She works from home.","He catches the bus.","My routine changes."]],
    ["Καταλήξεις -ed","Το -ed ακούγεται /t/, /d/ ή /ɪd/. Μην προσθέτεις πάντα ξεχωριστή συλλαβή.",["We walked along the beach.","It rained suddenly.","We decided to stay."]],
    ["Σύντομες μορφές μέλλοντος","Σύνδεσε I’ll, I’m going to και we’re meeting με την επόμενη λέξη.",["I’ll call you later.","I’m going to apply.","We’re meeting on Thursday."]],
    ["Ευγενικός τόνος","Σε αίτημα, άφησε τη φωνή να ανεβαίνει ελαφρά και τόνισε την κύρια πληροφορία.",["Could we have the bill, please?","What do you recommend?","I’ll have the soup."]],
    ["there και /ð/","Το /ð/ παράγεται με τη γλώσσα ελαφρά ανάμεσα στα δόντια. Μην το μετατρέπεις σε d ή z.",["There’s a leak.","The heating isn’t working.","There are two bedrooms."]],
    ["Συμφωνικά συμπλέγματα","Στα next platform και direct train μην προσθέτεις φωνήεν ανάμεσα στα σύμφωνα.",["the next platform","a direct train","Walk towards the bridge."]],
    ["Σύγκριση και έμφαση","Τόνισε τη συγκριτική λέξη και το δεύτερο αντικείμενο μετά το than.",["This one is cheaper.","It’s more reliable.","Which is the best option?"]],
    ["for, since και ασθενείς λέξεις","Τα for και have συχνά είναι άτονα. Δώσε βάρος στη διάρκεια ή στο αρχικό σημείο.",["I’ve felt ill for three days.","I’ve had it since Monday.","Have you taken anything?"]],
    ["could, can και may","Τα modal verbs είναι σύντομα και ακολουθούνται αμέσως από το κύριο ρήμα.",["Could you help me?","I can finish it.","I may need more time."]],
    ["Έμμεσες ερωτήσεις","Κράτησε ήρεμο τόνο και μη χρησιμοποιείς τον έντονο ρυθμό μιας άμεσης ερώτησης.",["Could you tell me what it means?","Do you know where it is?","Can you explain why?"]],
    ["Λέξεις ταξιδιού","Τόνισε την κύρια συλλαβή: BOOKing, LUGgage, aVAILable.",["I have a booking.","Is breakfast included?","Can I leave my luggage here?"]],
    ["Προσκλήσεις και contraction","Χρησιμοποίησε φυσικά I’d, we’re και don’t. Η πρόσκληση ακούγεται φιλική, όχι σαν διαταγή.",["I’d love to join you.","We’re meeting on Sunday.","Don’t worry."]],
    ["might, may και should","Κράτησε τα modal σύντομα και τόνισε το ρήμα ή την πληροφορία καιρού.",["It might rain.","There may be showers.","It should clear up."]],
    ["Συνδετικές λέξεις","Κάνε μικρή παύση μετά από first, after that και eventually.",["First, I took the train.","After that, I called the office.","Eventually, I got home."]],
    ["Present perfect rhythm","Το have είναι συχνά αδύναμο· το κύριο βάρος πέφτει στη μετοχή και στη χρονική πληροφορία.",["I’ve lived here for two years.","I’ve taken up cycling.","So far, it’s gone well."]],
    ["Προτάσεις σε meeting","Χαμήλωσε τον τόνο όταν ολοκληρώνεις πρόταση και ανέβασέ τον ελαφρά όταν ζητάς αντίδραση.",["I suggest starting early.","Could we change the deadline?","That makes sense."]],
    ["Past continuous","Σύνδεσε was/were με το -ing ρήμα και τόνισε το γεγονός που διακόπτει την κατάσταση.",["I was walking home.","We were waiting when it happened.","The phone suddenly rang."]],
    ["Ευγενική διαφωνία","Τόνισε ήπια το agree/disagree και άφησε παύση πριν από but ή however.",["I see your point, but…","I’m afraid I disagree.","However, there is a drawback."]],
    ["Ουδέτερη αναφορά","Δώσε βάρος στην πηγή και στα βασικά στοιχεία, όχι στην προσωπική σου αντίδραση.",["According to the report…","The council announced that…","The article claims that…"]],
    ["Οδηγίες με phrasal verbs","Τα back up, log in και switch off λειτουργούν ως ρυθμικά σύνολα.",["Back up your files.","Log in again.","Switch the device off."]],
    ["Συναίσθημα και ήπιος τόνος","Μίλα αργά σε συγγνώμη ή παρεξήγηση και τόνισε τη λύση.",["I’m sorry I misunderstood.","I was a little upset.","I’m glad we talked."]],
    ["Παθητική φωνή","Το be είναι σύντομο και το βάρος πέφτει στη μετοχή: CHARGED, DECLINED, REFUNDED.",["I was charged twice.","The payment was declined.","The fee will be refunded."]],
    ["Συμβουλή και chunking","Μάθε τα If I were you και Why don’t you ως έτοιμες φράσεις.",["If I were you, I’d start slowly.","Why don’t you take a walk?","You should get more rest."]],
    ["Ταξιδιωτική διευκρίνιση","Τόνισε αριθμούς, ώρες και δικαιώματα. Ζήτησε επανάληψη αντί να μαντεύεις.",["My flight was cancelled.","I missed my connection.","Am I entitled to compensation?"]],
    ["Αιτία και αποτέλεσμα","Κάνε μικρή παύση πριν από therefore και as a result, αλλά σύνδεσε φυσικά because of + ουσιαστικό.",["because of heavy traffic","so we took the bus","As a result, waste fell."]],
    ["Ήπιες γενικεύσεις","Τόνισε tend, often και may για να δείξεις ότι δεν κάνεις απόλυτη δήλωση.",["People tend to arrive on time.","Meals are often later.","Customs may vary."]],
    ["Second conditional","Το if-clause δίνει την υποθετική κατάσταση και το would-clause το φανταστικό αποτέλεσμα.",["If I had time, I’d travel.","What would you do?","I might apply."]],
    ["Συμβιβασμός και συνεργασία","Χρησιμοποίησε ήρεμο τόνο σε I agree, but και τόνισε τη λύση μετά το could.",["I agree, but cost is a concern.","That could work.","It’s a reasonable compromise."]],
    ["Συνδεδεμένος λόγος B1","Μην σταματάς σε κάθε λέξη. Οργάνωσε τις ιδέες σε νοηματικές ομάδες με σαφείς συνδέσμους.",["At first, it was difficult.","However, I kept practising.","As a result, I feel more confident."]]
  ];

  const pronunciationTranslations = [
    ["Γεια, τι κάνεις;","Κατάγομαι από την Ελλάδα.","Τα λέμε."],
    ["Δουλεύει από το σπίτι.","Εκείνος παίρνει το λεωφορείο.","Η καθημερινή μου ρουτίνα αλλάζει."],
    ["Περπατήσαμε κατά μήκος της παραλίας.","Έβρεξε ξαφνικά.","Αποφασίσαμε να μείνουμε."],
    ["Θα σου τηλεφωνήσω αργότερα.","Πρόκειται να κάνω αίτηση.","Θα συναντηθούμε την Πέμπτη."],
    ["Θα μπορούσαμε να έχουμε τον λογαριασμό, παρακαλώ;","Τι προτείνετε;","Θα πάρω τη σούπα."],
    ["Υπάρχει διαρροή.","Η θέρμανση δεν λειτουργεί.","Υπάρχουν δύο υπνοδωμάτια."],
    ["η επόμενη αποβάθρα","ένα απευθείας τρένο","Περπάτησε προς τη γέφυρα."],
    ["Αυτό είναι φθηνότερο.","Είναι πιο αξιόπιστο.","Ποια είναι η καλύτερη επιλογή;"],
    ["Νιώθω άρρωστος/η εδώ και τρεις ημέρες.","Το έχω από τη Δευτέρα.","Έχετε πάρει κάτι;"],
    ["Θα μπορούσατε να με βοηθήσετε;","Μπορώ να το τελειώσω.","Ίσως χρειαστώ περισσότερο χρόνο."],
    ["Θα μπορούσατε να μου πείτε τι σημαίνει;","Ξέρετε πού βρίσκεται;","Μπορείτε να εξηγήσετε γιατί;"],
    ["Έχω μια κράτηση.","Περιλαμβάνεται το πρωινό;","Μπορώ να αφήσω τις αποσκευές μου εδώ;"],
    ["Θα ήθελα πολύ να έρθω μαζί σας.","Θα συναντηθούμε την Κυριακή.","Μην ανησυχείς."],
    ["Ίσως βρέξει.","Ενδέχεται να σημειωθούν μπόρες.","Ο καιρός θα πρέπει να καθαρίσει."],
    ["Πρώτα, πήρα το τρένο.","Μετά από αυτό, τηλεφώνησα στο γραφείο.","Τελικά, έφτασα στο σπίτι."],
    ["Μένω εδώ εδώ και δύο χρόνια.","Έχω αρχίσει την ποδηλασία.","Μέχρι στιγμής, έχει πάει καλά."],
    ["Προτείνω να ξεκινήσουμε νωρίς.","Θα μπορούσαμε να αλλάξουμε την προθεσμία;","Αυτό βγάζει νόημα."],
    ["Περπατούσα προς το σπίτι.","Περιμέναμε όταν συνέβη.","Το τηλέφωνο χτύπησε ξαφνικά."],
    ["Καταλαβαίνω την άποψή σου, αλλά…","Λυπάμαι, αλλά διαφωνώ.","Ωστόσο, υπάρχει ένα μειονέκτημα."],
    ["Σύμφωνα με την αναφορά…","Το δημοτικό συμβούλιο ανακοίνωσε ότι…","Το άρθρο υποστηρίζει ότι…"],
    ["Δημιούργησε αντίγραφα ασφαλείας των αρχείων σου.","Συνδέσου ξανά.","Απενεργοποίησε τη συσκευή."],
    ["Λυπάμαι που παρεξήγησα.","Ήμουν λίγο αναστατωμένος/η.","Χαίρομαι που μιλήσαμε."],
    ["Χρεώθηκα δύο φορές.","Η πληρωμή απορρίφθηκε.","Το τέλος θα επιστραφεί."],
    ["Αν ήμουν στη θέση σου, θα ξεκινούσα σιγά-σιγά.","Γιατί δεν πας μια βόλτα;","Θα πρέπει να ξεκουραστείς περισσότερο."],
    ["Η πτήση μου ακυρώθηκε.","Έχασα την πτήση ανταπόκρισης.","Δικαιούμαι αποζημίωση;"],
    ["εξαιτίας της έντονης κυκλοφορίας","οπότε πήραμε το λεωφορείο","Ως αποτέλεσμα, τα απορρίμματα μειώθηκαν."],
    ["Οι άνθρωποι τείνουν να φτάνουν στην ώρα τους.","Τα γεύματα γίνονται συχνά αργότερα.","Τα έθιμα μπορεί να διαφέρουν."],
    ["Αν είχα χρόνο, θα ταξίδευα.","Τι θα έκανες;","Ίσως έκανα αίτηση."],
    ["Συμφωνώ, αλλά το κόστος αποτελεί ανησυχία.","Αυτό θα μπορούσε να λειτουργήσει.","Είναι ένας λογικός συμβιβασμός."],
    ["Στην αρχή, ήταν δύσκολο.","Ωστόσο, συνέχισα να εξασκούμαι.","Ως αποτέλεσμα, νιώθω μεγαλύτερη αυτοπεποίθηση."]
  ];

  const readingComprehension = [
    ["Πότε μετακόμισε η Anna στη γειτονιά;",["Two weeks ago.","Two months ago.","Last year."],0,"Η Anna λέει ότι μετακόμισε πριν από δύο εβδομάδες."],
    ["Πότε πηγαίνει συνήθως η Maya για περπάτημα;",["In the evening.","Before work.","At lunchtime."],0,"Η Maya λέει ότι συνήθως περπατά το βράδυ."],
    ["Τι έκαναν όταν άρχισε να βρέχει;",["They found a café.","They went straight home.","They stayed on the beach."],0,"Ο Chris λέει ότι ευτυχώς βρήκαν ένα όμορφο καφέ."],
    ["Γιατί πρέπει να ακυρώσει ο Tom την αυριανή συνάντηση;",["He is seeing a client at six.","He is travelling on Thursday.","He is working from home."],0,"Ο Tom έχει συνάντηση με πελάτη στις έξι."],
    ["Τι αποφασίζει να παραγγείλει ο πελάτης;",["The soup and the grilled vegetables.","The soup and the fish.","Only the grilled vegetables."],0,"Ο πελάτης επιλέγει τη σούπα και τα ψητά λαχανικά."],
    ["Πώς θα αντιμετωπίσει ο ιδιοκτήτης τη διαρροή;",["He will send a plumber tomorrow morning.","He will repair it himself tonight.","He will call again next week."],0,"Ο ιδιοκτήτης θα στείλει υδραυλικό αύριο το πρωί."],
    ["Χρειάζεται ο ταξιδιώτης να αλλάξει τρένο;",["No, the service is direct.","Yes, after twenty minutes.","Yes, at Oxford."],0,"Το δρομολόγιο προς την Οξφόρδη είναι απευθείας."],
    ["Γιατί θέλει ο πελάτης να αλλάξει τα ακουστικά;",["The left side does not work.","They are the wrong colour.","They are too expensive."],0,"Η αριστερή πλευρά των ακουστικών δεν λειτουργεί."],
    ["Από πότε έχει ο ασθενής πονόλαιμο;",["Since Monday.","Since yesterday.","For three weeks."],0,"Ο ασθενής έχει πονόλαιμο από τη Δευτέρα."],
    ["Ποιος θα βοηθήσει με την τελευταία ενότητα της αναφοράς;",["Lena.","The manager.","A client."],0,"Ο προϊστάμενος προτείνει να βοηθήσει η Lena."],
    ["Γιατί χρησιμοποιείται present perfect στο παράδειγμα;",["The experience is connected to the present.","The action will happen in the future.","It describes a daily habit."],0,"Η εμπειρία συνδέεται με το παρόν."],
    ["Πότε σερβίρεται το πρωινό;",["From seven until ten.","From six until nine.","From eight until eleven."],0,"Το πρωινό σερβίρεται από τις επτά έως τις δέκα."],
    ["Ποια πρόσκληση μπορεί να δεχτεί η Sophie;",["Coffee on Sunday.","Dinner on Friday.","Lunch on Saturday."],0,"Η Sophie εργάζεται αργά την Παρασκευή, αλλά μπορεί την Κυριακή."],
    ["Γιατί αποφασίζουν να μην ακυρώσουν τη βόλτα;",["The weather should clear up by four.","It will only rain in the morning.","The walk will be indoors."],0,"Η πρόγνωση δείχνει ότι ο καιρός θα ανοίξει μέχρι τις τέσσερις."],
    ["Γιατί άργησε ο Nick στη συνάντηση;",["He missed his first train.","His phone stopped working.","He had to collect a parcel."],0,"Ο Nick έχασε το πρώτο του τρένο."],
    ["Τι βοήθησε τον Mark να κάνει φίλους;",["He joined a local club.","He found a new job.","He moved to another city."],0,"Ο Mark γράφτηκε σε έναν τοπικό σύλλογο."],
    ["Τι αποφασίζουν να βάλουν σε προτεραιότητα;",["The customer orders.","The website update.","The phone calls."],0,"Αποφασίζουν να ολοκληρώσουν πρώτα τις παραγγελίες των πελατών."],
    ["Πώς κατάφερε η Jo να επικοινωνήσει με τον ιδιοκτήτη του σκύλου;",["She called the number on its collar.","She contacted the police.","She posted a photo online."],0,"Η Jo τηλεφώνησε στον αριθμό που βρήκε στο περιλαίμιο."],
    ["Ποιο μειονέκτημα της εργασίας από το σπίτι αναφέρει ο Noah;",["Some people feel isolated.","It increases travel time.","It gives parents less flexibility."],0,"Ο Noah αναφέρει ότι ορισμένοι άνθρωποι νιώθουν απομονωμένοι."],
    ["Ποιες αλλαγές αναφέρει το ρεπορτάζ για τα λεωφορεία;",["More evening buses and two new routes.","Fewer buses and higher prices.","Two new train routes."],0,"Το σχέδιο περιλαμβάνει περισσότερα βραδινά λεωφορεία και δύο νέες διαδρομές."],
    ["Τι πρέπει να κάνει ο χρήστης πριν εγκαταστήσει την ενημέρωση;",["Back up the files.","Buy a new laptop.","Delete the video app."],0,"Η υποστήριξη προτείνει πρώτα τη δημιουργία αντιγράφων ασφαλείας."],
    ["Γιατί η Sara δεν είχε δει τα μηνύματα της Mina;",["Her phone was broken.","She was too busy.","She had forgotten her password."],0,"Το τηλέφωνο της Sara ήταν χαλασμένο."],
    ["Ποιο ήταν το ποσό της διπλής χρέωσης;",["Forty-eight pounds.","Twelve pounds.","Three hundred pounds."],0,"Η συναλλαγή ήταν σαράντα οκτώ λίρες."],
    ["Ποια αλλαγή αποφασίζει να δοκιμάσει ο πελάτης;",["A short lunchtime walk three times a week.","A long run every morning.","A daily evening gym session."],0,"Ο πελάτης θεωρεί εφικτό έναν σύντομο περίπατο τρεις φορές την εβδομάδα."],
    ["Τι θα προσφέρει η αεροπορική εταιρεία για τη νύχτα;",["Accommodation, meal vouchers and hotel transport.","Only a ticket refund.","Only a seat on the next flight."],0,"Ο επιβάτης δικαιούται διαμονή, κουπόνια φαγητού και μεταφορά."],
    ["Ποιοι πρέπει επίσης να κάνουν μεγαλύτερες περιβαλλοντικές αλλαγές;",["Governments and companies.","Only individual drivers.","Only public transport users."],0,"Ο Owen τονίζει και την ευθύνη κυβερνήσεων και εταιρειών."],
    ["Τι συνηθίζει η οικογένεια του James όταν επισκέπτεται κάποιον;",["They arrive on time and bring something small.","They arrive late and bring nothing.","They call only after dinner."],0,"Συνήθως φτάνουν στην ώρα τους και φέρνουν ένα μικρό δώρο."],
    ["Γιατί ο Theo προτιμά να μείνει σε μία πόλη;",["He would have more chances to meet local people.","The English course would be free.","He would not need to study."],0,"Η παραμονή σε ένα μέρος θα του δώσει περισσότερες ευκαιρίες να γνωρίσει ντόπιους."],
    ["Ποιον συμβιβασμό προτείνει η ομάδα για το πάρκο;",["Low-level lights that switch off after midnight.","Closing the park after dark.","Bright lights that stay on all night."],0,"Προτείνουν χαμηλό φωτισμό που θα κλείνει μετά τα μεσάνυχτα."],
    ["Τι θέλει ακόμη να βελτιώσει ο μαθητής;",["Understanding faster conversations and using more vocabulary.","Writing dates and numbers only.","Translating every sentence first."],0,"Ο μαθητής θέλει να καταλαβαίνει γρηγορότερες συζητήσεις και να διευρύνει το λεξιλόγιό του."]
  ];

  const modelAnswers = [
    "Hi, I’m Eleni. I’m originally from Thessaloniki, but I live in London now. I moved here three months ago for work. The neighbourhood is quite lively, and I’m enjoying it so far. It was nice meeting you. See you around!",
    "On weekdays, I usually get up at seven and have a quick breakfast. I commute by bus and start work at nine. I often go for a walk during my lunch break. In the evening, I cook, revise English and sometimes watch a series.",
    "Last weekend, I visited a friend by the sea. We arrived early and spent the morning walking. Suddenly, it started to rain, so we found a small café. Luckily, the weather improved later, and we had a great afternoon.",
    "I’m afraid I can’t meet on Tuesday because I’m seeing a client after work. Could we reschedule for Thursday at seven instead? I’m free then, and I’ll book a table near the station. Let me know if that works for you.",
    "Good evening. I’d like the vegetable soup as a starter and the grilled fish for my main course. I’m allergic to nuts, so could you check whether either dish contains them? Could we also have some water, please?",
    "I’m writing about a leak under the kitchen sink. It started yesterday and is getting worse. I have turned off the water, but the cupboard is already wet. Could you arrange for a plumber to visit as soon as possible?",
    "Leave the station through the main exit and walk towards the bridge. Go across the road, then turn left at the first junction. Walk past the bank. The hotel is opposite the library, next to a small café.",
    "I compared two phones. Model A is cheaper and easier to use, while Model B has a better camera and is more reliable. Model B is more expensive, but I think it is worth the extra money because I take many photos.",
    "I have had a sore throat and a slight fever since Monday. I also feel tired and dizzy in the morning. I have taken painkillers, but the symptoms have not improved. I would like to book an appointment this week.",
    "The report is nearly finished, but I may need help with the final section. Could Lena check the figures while I complete the summary? I can send you a full draft by Thursday afternoon and make any final changes on Friday.",
    "I learn best when I study a little every day. I revise vocabulary with example sentences and listen to short recordings several times. I still struggle with fast speech, so I slow the audio down first and then listen again at normal speed.",
    "I’d like to confirm my booking for a double room from 14 to 17 June. Could you tell me whether breakfast is included? I would also like a quiet room and, if possible, late check-out on the final day.",
    "Would you like to join us for dinner on Saturday? We’re meeting at a small restaurant near the centre at eight. If you’re busy, perhaps we could have coffee on Sunday instead. Let me know what suits you.",
    "The forecast says there may be showers in the morning, but it should clear up later. Let’s meet at four and take waterproof jackets just in case. If the weather gets worse, we can visit the museum instead.",
    "Yesterday was extremely busy. First, I missed my train, so I arrived late for a meeting. After that, I picked up a parcel and sorted out a banking problem. Eventually, I got home at eight, tired but relieved.",
    "I moved abroad two years ago. At first, it was difficult to settle in, but I joined a local sports club and made new friends. Since then, I have become more independent and confident. So far, the experience has been very positive.",
    "We agreed that customer orders are the main priority. Sam will take over the urgent orders, while Lina handles phone calls. I will update the website after the orders are complete. Everyone will keep the manager updated before Friday’s deadline.",
    "I was walking home through the park when I heard a strange noise. A small dog was following me. I checked its collar and called the owner. In the end, she arrived to collect it, and I felt very relieved.",
    "In my view, working from home has several advantages. It saves travel time and offers flexibility. However, some people feel isolated or find it difficult to switch off. A mixed system may be the best solution because it offers both contact and flexibility.",
    "According to the report, the council will introduce two new bus routes and more evening services. The changes aim to help people who work late and reduce traffic. The council has not yet announced the exact starting date.",
    "First, back up your important files. Next, update the app and restart the device. If the problem continues, check the internet connection and privacy settings. Finally, contact support and explain exactly when the screen freezes.",
    "I’m sorry I misunderstood your message. I thought you were ignoring me, but I now understand that your phone was broken. I should have asked before becoming upset. I value our friendship and I’m glad we have talked about it.",
    "I was charged twice for the same purchase on 12 May. Both charges are for £48 and appear on my statement. Please investigate the duplicate transaction and confirm when the extra charge will be refunded.",
    "I want to become more active, but a demanding plan would be difficult to maintain. I will start with a twenty-minute walk three times a week and gradually increase the distance. I will also cut down on sugary snacks and protect my sleep routine.",
    "My first flight was delayed, so I missed my connection. The airline moved me to a flight the next morning and arranged a hotel. I would like confirmation that I am entitled to meal vouchers, transport and any available compensation.",
    "Individuals can reduce waste by buying only what they need, reusing products and choosing public transport. However, companies and governments also have a major responsibility. Better services and clearer rules can make sustainable choices easier for everyone.",
    "In Greece, meals with family often begin later and may last a long time. In Britain, people may eat earlier, although customs vary between families. In both cultures, bringing something small for the host is usually appreciated.",
    "If I had three free months, I would take an intensive English course in the UK. I would stay in one city so that I could meet local people and practise regularly. My biggest challenge would be the cost, so I would save and plan carefully first.",
    "Residents agreed that the park needs better lighting, but they were concerned about nearby homes. The group reached a compromise: low-level lights will be installed on the main paths and switched off after midnight. The plan will be reviewed after three months.",
    "I started this course because I needed more confidence in English. At first, listening and speaking were difficult; however, regular practice helped. I can now explain experiences, solve everyday problems and express opinions. My next step is to join more real conversations."
  ];

  const culture = [
    "Στα αγγλικά, το small talk χρησιμοποιείται συχνά για να δημιουργήσει άνεση πριν από το κύριο θέμα.",
    "Η ακρίβεια στη συχνότητα βοηθά να ακούγεσαι φυσικός: usually και often δεν σημαίνουν always.",
    "Μια καλή αγγλική αφήγηση οργανώνεται με χρόνο, γεγονός και αντίδραση, όχι μόνο με σειρά ρημάτων.",
    "Το I’m afraid… μαλακώνει μια ακύρωση ή δυσάρεστη πληροφορία χωρίς να σημαίνει κυριολεκτικά φόβο.",
    "Σε αγγλόφωνο εστιατόριο, please και thank you χρησιμοποιούνται συχνά σε κάθε στάδιο της συναλλαγής.",
    "Σε αίτημα επισκευής, περιέγραψε πρώτα το πρόβλημα, μετά τη σοβαρότητα και τέλος την ενέργεια που ζητάς.",
    "Στις μετακινήσεις, επανάλαβε αποβάθρα, ώρα και αλλαγή για επιβεβαίωση όταν η πληροφορία είναι κρίσιμη.",
    "Το Could I…? είναι ασφαλής και ευγενικός τρόπος για αλλαγή ή επιστροφή προϊόντος.",
    "Στην υγεία, οι σαφείς πληροφορίες για διάρκεια και ένταση είναι πιο χρήσιμες από περίπλοκο λεξιλόγιο.",
    "Στην εργασία, ένα αίτημα ακούγεται συνεργατικό όταν περιλαμβάνει λόγο και συγκεκριμένη προθεσμία.",
    "Η φράση I didn’t quite understand είναι φυσική και ευγενική όταν ζητάς διευκρίνιση.",
    "Στο Ηνωμένο Βασίλειο, ground floor είναι το ισόγειο και first floor ο επόμενος όροφος.",
    "Το I’d love to, but… συνδυάζει θετική στάση με ευγενική άρνηση.",
    "Το just in case σημαίνει ότι προετοιμάζεσαι για μια πιθανότητα χωρίς να θεωρείς ότι θα συμβεί σίγουρα.",
    "Στο A2+, στόχος είναι να κρατάς τη συζήτηση λειτουργική ακόμη και όταν συμβαίνει κάτι απρόσμενο.",
    "Το present perfect είναι ιδιαίτερα συχνό στα βρετανικά αγγλικά όταν μια πρόσφατη εμπειρία συνδέεται με το τώρα.",
    "Σε meeting, η σαφής κατανομή αρμοδιοτήτων είναι εξίσου σημαντική με τη γραμματική ακρίβεια.",
    "Οι ιστορίες γίνονται πιο ενδιαφέρουσες όταν περιλαμβάνουν φόντο, αλλαγή, συναίσθημα και αποτέλεσμα.",
    "Η ευγενική διαφωνία συχνά αρχίζει με αναγνώριση: I see your point, but…",
    "Σε περίληψη είδησης, ξεχώρισε τι αναφέρει η πηγή από τη δική σου άποψη.",
    "Οι ψηφιακές οδηγίες πρέπει να είναι σύντομες, αριθμημένες και να αποφεύγουν ασαφείς αντωνυμίες.",
    "Σε δύσκολη συζήτηση, οι φράσεις I thought… και I felt… ακούγονται λιγότερο κατηγορητικές από το You always…",
    "Σε οικονομικό παράπονο, κράτησε ημερομηνία, ποσό και αναμενόμενη λύση απολύτως σαφή.",
    "Μια μικρή συνήθεια που διατηρείται είναι συνήθως πιο χρήσιμη από ένα έντονο πρόγραμμα που εγκαταλείπεται.",
    "Σε ταξιδιωτικό πρόβλημα, ζήτησε συγκεκριμένα alternative route, accommodation, refund ή compensation.",
    "Η οργανωμένη άποψη B1 περιλαμβάνει θέση, αιτία, παράδειγμα και αναγνώριση ευρύτερης ευθύνης.",
    "Οι πολιτισμικές περιγραφές είναι πιο ακριβείς όταν χρησιμοποιούν often, tend to και may αντί για always.",
    "Ο second conditional σε βοηθά να εξερευνάς δυνατότητες χωρίς να τις παρουσιάζεις ως βέβαια σχέδια.",
    "Ο καλός συμβιβασμός αναγνωρίζει την κύρια ανάγκη και μειώνει τη βασική ανησυχία της άλλης πλευράς.",
    "Στο B1, η επιτυχία δεν είναι να μην κάνεις λάθη αλλά να μεταφέρεις συνδεδεμένο νόημα και να διορθώνεσαι όταν χρειάζεται."
  ];

  const units = window.ENGLISH_COURSE.units;
  window.ENGLISH_MASTERY = {
    units: units.map((courseUnit, index) => {
      const previous = units[(index + units.length - 1) % units.length];
      const next = units[(index + 1) % units.length];
      const readingText = courseUnit.dialogue.map(line => `${line[0]}: ${line[1]}`).join(" ");
      const dictationLine = courseUnit.dialogue[courseUnit.dialogue.length - 1][1];
      return {
        id: courseUnit.id,
        canDo: [courseUnit.goal, `Μπορώ να χρησιμοποιήσω τη γλώσσα της ενότητας σε συνδεδεμένη προφορική ή γραπτή απάντηση επιπέδου ${courseUnit.cefr}.`],
        pronunciation: { focus: pronunciation[index][0], tip: pronunciation[index][1], examples: pronunciation[index][2], translations: pronunciationTranslations[index] },
        reading: {
          title: `${courseUnit.title} · dialogue in context`,
          text: readingText,
          questions: [
            readingComprehension[index],
            ["Ποιο είναι το κύριο θέμα του κειμένου;", [courseUnit.subtitle, next.subtitle, previous.subtitle], 0, `Το κείμενο εστιάζει στο θέμα: ${courseUnit.subtitle}.`]
          ]
        },
        dictation: { text: dictationLine, hint: "Άκου πρώτα για το συνολικό νόημα και έπειτα για contractions, μικρές λειτουργικές λέξεις και καταλήξεις." },
        modelAnswer: modelAnswers[index],
        culture: culture[index],
        audio: {
          reading: `audio/en-${courseUnit.id}-reading.mp3?v=3`,
          pronunciation: `audio/en-${courseUnit.id}-pronunciation.mp3?v=2`,
          pronunciationExamples: pronunciation[index][2].map((_, exampleIndex) => `audio/en-${courseUnit.id}-pronunciation-${exampleIndex + 1}.mp3?v=2`),
          dictation: `audio/en-${courseUnit.id}-dictation.mp3?v=2`
        }
      };
    }),
    checkpoints: {
      "05": { title: "Checkpoint 1 · Everyday English", scenario: "Γνώρισε κάποιον, οργάνωσε σχέδιο και διαχειρίσου παραγγελία.", tasks: ["Άκου σύντομη γνωριμία και εντόπισε βασικές πληροφορίες.","Διάβασε πρόγραμμα και μενού.","Ηχογράφησε γνωριμία και πρόσκληση 60 δευτερολέπτων.","Γράψε μήνυμα με σχέδιο και ειδικό αίτημα."] },
      "10": { title: "Checkpoint 2 · Practical independence", scenario: "Διαχειρίσου σπίτι, μετακίνηση, αγορά, υγεία και εργασία.", tasks: ["Άκου ανακοίνωση και εντόπισε αλλαγή.","Διάβασε πρακτικό email.","Ηχογράφησε αίτημα βοήθειας.","Γράψε σαφές επαγγελματικό ή προσωπικό μήνυμα."] },
      "15": { title: "Checkpoint 3 · A2 consolidation", scenario: "Συνδύασε τις δεξιότητες A2 σε μία πολυάσχολη ημέρα.", tasks: ["Ξεχώρισε σχέδιο, πρόβλημα και λύση σε ακρόαση.","Διάβασε δύο πρακτικά κείμενα.","Αφηγήσου ημέρα με συνδετικές λέξεις.","Γράψε 100–120 λέξεις με σαφή χρονική σειρά."] },
      "20": { title: "Checkpoint 4 · Entering B1", scenario: "Μίλησε για αλλαγή, συνεργασία, ιστορία, άποψη και είδηση.", tasks: ["Άκου συζήτηση και ξεχώρισε θέση και λόγο.","Διάβασε σύντομη είδηση.","Ηχογράφησε ιστορία ή άποψη δύο λεπτών.","Γράψε οργανωμένη παράγραφο με αντίθεση και παράδειγμα."] },
      "25": { title: "Checkpoint 5 · Solving problems", scenario: "Λύσε ψηφιακό, κοινωνικό, οικονομικό, υγειονομικό ή ταξιδιωτικό πρόβλημα.", tasks: ["Άκου πρόβλημα και εντόπισε την προτεινόμενη λύση.","Διάβασε επίσημη απάντηση υπηρεσίας.","Ηχογράφησε παράπονο με συγκεκριμένο αίτημα.","Γράψε επίσημο email 130–150 λέξεων."] },
      "30": { title: "Final B1 checkpoint · My English voice", scenario: "Ολοκλήρωσε προσομοίωση τεσσάρων δεξιοτήτων και παρουσίασε την πρόοδό σου.", tasks: ["Άκου δύο αυθεντικού τύπου μηνύματα και κράτησε σημειώσεις.","Διάβασε άρθρο, email και ανακοίνωση.","Μίλησε δύο λεπτά και απάντησε σε ερωτήσεις.","Γράψε 160–180 συνδεδεμένες λέξεις με σαφή θέση και αποτέλεσμα."] }
    }
  };
})();
