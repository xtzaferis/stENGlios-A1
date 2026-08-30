# Content and audio notice

## Course content

The English learning texts, dialogues, exercises, Greek translations, explanations, and interface copy in this repository are original stENGlios project content. Do not add copied textbook, news, podcast, video, or other third-party material unless its licence explicitly permits the intended commercial use and redistribution and the required attribution is recorded here.

## Synthetic audio and usage basis

The repository's synthetic English MP3 files are generated from original stENGlios course texts through the official Google Cloud Text-to-Speech API. General course material uses the male `en-GB-Wavenet-B` voice; dialogues and guided readings use documented male and female British English voices. The generated manifest and exact track breakdown are recorded in `audio/provenance.json`. No recordings copied from speakers, consumer websites, videos, podcasts, other courses, or unofficial text-to-speech endpoints are included.

Google's Cloud Text-to-Speech documentation states that audio data files created with the service may be used to power applications or augment media, subject to the Google Cloud Platform Terms of Service and applicable law. On that basis, these generated files are used and distributed as application assets in stENGlios. This is a record of provenance and the applicable service terms, not a claim that Google owns, endorses, or separately licenses the stENGlios course.

- [Cloud Text-to-Speech basics](https://docs.cloud.google.com/text-to-speech/docs/basics)
- [Google Cloud Terms of Service](https://cloud.google.com/terms)

The provider, voice, generation date, track count, and relevant links are recorded in [`audio/provenance.json`](audio/provenance.json). Generation instructions are in [`audio/README.md`](audio/README.md).

Google Cloud and Text-to-Speech are Google services and trademarks. Their mention identifies the generation service and does not imply that Google created, reviewed, endorsed, or licenses the stENGlios course content.

The right to use the generated audio also depends on having the necessary rights to the source text. The source text in this repository is identified above as original stENGlios material. Anyone adding new source material must verify its rights separately.

## Device voice fallback

When a generated MP3 is unavailable, the site requests an English speech-synthesis voice through the learner's browser or operating system. stENGlios does not send that text to its own server. The browser, operating system, or voice provider may process device-voice requests according to its own settings and privacy terms. The fallback is not distributed as part of this repository, and its quality and availability depend on the device.

## Learner microphone recordings

Speaking exercises use the browser's MediaRecorder capability after the learner grants microphone permission. During one exercise, stENGlios reuses that permission and disables capture between takes. The stream is released when the learner changes exercises or leaves the page. Recordings remain temporarily in browser memory, are not uploaded, and are discarded when the exercise is reset or the page is refreshed or closed.
