# Content and audio notice

## Course content

The English learning texts, dialogues, exercises, Greek translations, explanations, and interface copy in this repository are original stENGlios project content. Do not add copied textbook, news, podcast, video, or other third-party material unless its licence explicitly permits the intended commercial use and redistribution and the required attribution is recorded here.

## Synthetic audio

The course is prepared to use synthetic English speech generated from its original texts through the official Google Cloud Text-to-Speech API. No recordings from speakers, consumer websites, videos, podcasts, or unofficial text-to-speech endpoints are included.

- [Cloud Text-to-Speech basics](https://docs.cloud.google.com/text-to-speech/docs/basics)
- [Google Cloud Terms of Service](https://cloud.google.com/terms)

The provider, voice, generation status, track count, and relevant links are recorded in [`audio/provenance.json`](audio/provenance.json). Generation instructions are in [`audio/README.md`](audio/README.md).

Google Cloud and Text-to-Speech are Google services and trademarks. Their mention identifies the optional generation service and does not imply that Google created, reviewed, endorsed, or licenses the stENGlios course content.

## Device voice fallback

When a generated MP3 is unavailable, the site requests an English speech-synthesis voice installed in the learner's browser or operating system. That fallback is played locally and is not distributed as part of this repository. Voice quality and availability depend on the device.

## Learner microphone recordings

Speaking exercises use the browser's MediaRecorder capability after the learner grants microphone permission. During one exercise, stENGlios reuses that permission and disables capture between takes. The stream is released when the learner changes exercises or leaves the page. Recordings remain temporarily in browser memory, are not uploaded, and are discarded when the exercise is reset or the page is refreshed or closed.
