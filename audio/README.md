# stENGlios English audio

Μην προσθέτεις ήχο από καταναλωτικές υπηρεσίες, ανεπίσημα endpoints, βίντεο ή τρίτες πηγές χωρίς σαφή δικαιώματα αναδιανομής.

Τα MP3 του repository δημιουργούνται από πρωτότυπα κείμενα stENGlios μέσω του επίσημου Google Cloud Text-to-Speech API. Το βασικό υλικό χρησιμοποιεί την ανδρική φωνή `en-GB-Wavenet-B`, ενώ οι διάλογοι και οι καθοδηγούμενες αναγνώσεις χρησιμοποιούν ξεχωριστές ανδρικές και γυναικείες φωνές. Ο ακριβής αριθμός αρχείων και η ανάλυσή τους καταγράφονται στο `provenance.json`. Η Google δηλώνει στην τεκμηρίωσή της ότι τα αρχεία ήχου που δημιουργούνται με την υπηρεσία μπορούν να χρησιμοποιηθούν σε εφαρμογές και μέσα, σύμφωνα με τους όρους του Google Cloud και την ισχύουσα νομοθεσία.

- https://docs.cloud.google.com/text-to-speech/docs/basics
- https://cloud.google.com/terms

Αυτό αποτελεί καταγραφή προέλευσης και βάσης χρήσης, όχι ισχυρισμό ότι η Google κατέχει, εγκρίνει ή παραχωρεί ξεχωριστή άδεια για το περιεχόμενο του stENGlios. Χωρίς ένα τοπικό MP3, ο browser επιχειρεί να χρησιμοποιήσει αγγλική φωνή της συσκευής.

## Δημιουργία ήχου

1. Επίλεξε Google Cloud project και ενεργοποίησε billing και Cloud Text-to-Speech API.
2. Εκτέλεσε `gcloud auth application-default login`.
3. Έλεγξε το πλάνο χωρίς κλήση API:

   ```powershell
   node scripts/generate-google-tts.mjs --dry-run
   ```

4. Δημιούργησε τα MP3:

   ```powershell
   node scripts/generate-google-tts.mjs --only-missing
   ```

### Regenerate only the dialogues

The dialogue generator uses SSML to place each speaker on a separate British English voice. Run this command without `--only-missing`, because the existing dialogue files must be replaced:

```powershell
node scripts/generate-google-tts.mjs --dialogues-only
```

The default dialogue voices are `en-GB-Wavenet-F` and `en-GB-Wavenet-A` for female speakers, and `en-GB-Wavenet-B` and `en-GB-Wavenet-D` for male speakers. The speaker-to-gender assignments are recorded in `curriculum/dialogue-voices.js`.

### Regenerate everything except the dialogues

Use this after changing the main course voice. It replaces vocabulary, readings, pronunciation, dictation, and general listening while preserving all 30 multi-speaker dialogue files:

```powershell
node scripts/generate-google-tts.mjs --non-dialogues-only
```

### Regenerate only the guided readings

Guided readings use the same explicit speaker assignments as the dialogues, with separate male and female voices in each reading MP3:

```powershell
node scripts/generate-google-tts.mjs --guided-readings-only
```

### Generate only the grammar examples

Each grammar example has its own English MP3. Greek translations are interface text and are not sent to Text-to-Speech:

```powershell
node scripts/generate-google-tts.mjs --grammar-only
```

Η προεπιλεγμένη φωνή για το βασικό υλικό είναι η ανδρική `en-GB-Wavenet-B`. Μπορείς να την αλλάξεις προσωρινά:

```powershell
$env:STENGLIOS_TTS_VOICE = "en-GB-Wavenet-C"
node scripts/generate-google-tts.mjs --only-missing
```

Ο generator δημιουργεί διαλόγους, αναγνώσεις, υπαγορεύσεις, ασκήσεις προφοράς και ξεχωριστό ήχο λεξιλογίου. Δημιουργεί επίσης το `provenance.json`, ώστε η υπηρεσία, η φωνή και η ημερομηνία παραγωγής να παραμένουν ελέγξιμες.

Μην κάνεις ποτέ commit credentials, access tokens, API keys ή service-account JSON.
