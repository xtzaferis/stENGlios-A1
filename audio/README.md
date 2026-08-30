# stENGlios English audio

Μην προσθέτεις ήχο από καταναλωτικές υπηρεσίες, ανεπίσημα endpoints, βίντεο ή τρίτες πηγές χωρίς σαφή δικαιώματα αναδιανομής.

Το μάθημα μπορεί να χρησιμοποιήσει MP3 που δημιουργούνται μέσω του επίσημου Google Cloud Text-to-Speech API. Χωρίς MP3, ο browser επιχειρεί να χρησιμοποιήσει τοπική αγγλική φωνή συσκευής.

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
