# stENGlios English audio

Μην προσθέτεις ήχο από καταναλωτικές υπηρεσίες, ανεπίσημα endpoints, βίντεο ή τρίτες πηγές χωρίς σαφή δικαιώματα αναδιανομής.

Το repository περιλαμβάνει 448 MP3 που δημιουργήθηκαν από πρωτότυπα κείμενα stENGlios μέσω του επίσημου Google Cloud Text-to-Speech API, με τη φωνή `en-GB-Wavenet-F`. Η Google δηλώνει στην τεκμηρίωσή της ότι τα αρχεία ήχου που δημιουργούνται με την υπηρεσία μπορούν να χρησιμοποιηθούν σε εφαρμογές και μέσα, σύμφωνα με τους όρους του Google Cloud και την ισχύουσα νομοθεσία.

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

Η προεπιλεγμένη φωνή είναι `en-GB-Wavenet-F`. Μπορείς να την αλλάξεις προσωρινά:

```powershell
$env:STENGLIOS_TTS_VOICE = "en-GB-Wavenet-C"
node scripts/generate-google-tts.mjs --only-missing
```

Ο generator δημιουργεί διαλόγους, αναγνώσεις, υπαγορεύσεις, ασκήσεις προφοράς και ξεχωριστό ήχο λεξιλογίου. Δημιουργεί επίσης το `provenance.json`, ώστε η υπηρεσία, η φωνή και η ημερομηνία παραγωγής να παραμένουν ελέγξιμες.

Μην κάνεις ποτέ commit credentials, access tokens, API keys ή service-account JSON.
