# stENGlios A1

stENGlios A1 is a static Norwegian Bokmål course for English-speaking beginners. It contains 30 structured CEFR A1 units covering reading, listening, speaking, writing, grammar, vocabulary, pronunciation and practical everyday communication.

## Course features

- 30 complete A1 units and six integrated checkpoints
- 229 vocabulary entries with Norwegian example sentences
- 441 locally stored Norwegian synthetic-speech recordings
- Guided reading, dictation and pronunciation practice
- Browser-based speaking recorder with playback and re-recording
- Daily vocabulary review and progress stored locally in the browser
- Responsive static interface with no application server or database

## Run locally

From the repository directory, start a local web server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`. Using localhost is required for reliable microphone access; opening `index.html` directly is not sufficient for every browser feature.

## Project structure

- `index.html` — interface, interactions and local progress
- `curriculum/` — the 30-unit course and mastery activities
- `audio/` — generated Norwegian audio and provenance information
- `scripts/generate-google-tts.mjs` — Google Cloud Text-to-Speech generator

## Content and audio

The English explanations and Norwegian learning material are original project content. The committed MP3 files are synthetic speech generated with Google Cloud Text-to-Speech. See [CONTENT_AND_AUDIO_NOTICE.md](CONTENT_AND_AUDIO_NOTICE.md) and [audio/provenance.json](audio/provenance.json) for details.
