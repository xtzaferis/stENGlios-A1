import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import os from "node:os";
import path from "node:path";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, "..");
const audioDirectory = path.join(projectDirectory, "audio");
const endpoint = "https://texttospeech.googleapis.com/v1/text:synthesize";
const voice = {
  languageCode: "en-GB",
  name: process.env.STENGLIOS_TTS_VOICE || "en-GB-Wavenet-B"
};
const dialogueVoices = {
  female: [
    process.env.STENGLIOS_TTS_FEMALE_VOICE || "en-GB-Wavenet-F",
    process.env.STENGLIOS_TTS_FEMALE_VOICE_2 || "en-GB-Wavenet-A"
  ],
  male: [
    process.env.STENGLIOS_TTS_MALE_VOICE || "en-GB-Wavenet-B",
    process.env.STENGLIOS_TTS_MALE_VOICE_2 || "en-GB-Wavenet-D"
  ]
};

globalThis.window = globalThis;
await import(pathToFileURL(path.join(projectDirectory, "curriculum", "english-course.js")).href);
await import(pathToFileURL(path.join(projectDirectory, "curriculum", "english-units-11-20.js")).href);
await import(pathToFileURL(path.join(projectDirectory, "curriculum", "english-units-21-30.js")).href);
await import(pathToFileURL(path.join(projectDirectory, "curriculum", "dialogue-voices.js")).href);
await import(pathToFileURL(path.join(projectDirectory, "curriculum", "grammar-support.js")).href);
await import(pathToFileURL(path.join(projectDirectory, "curriculum", "english-mastery.js")).href);

const generalTracks = [
  ["en-listening.mp3", "I have lived here for six months, and I am starting to feel at home."]
];

const readingTracks = [
  ["en-reading.mp3", "Maria moved to Bristol six months ago because she found a new job there. At first, she found the city confusing, but now she cycles to work and spends her weekends exploring local markets. She has already made a few friends through an evening photography class."]
];

const escapeSsml = (text) => text
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");
const buildMultiVoiceSsml = (unit) => {
  const genders = globalThis.ENGLISH_DIALOGUE_GENDERS[unit.id];
  const speakerVoices = new Map();
  const genderUseCount = { female: 0, male: 0 };
  const turns = unit.dialogue.map(([speaker, english]) => {
    const gender = genders?.[speaker];
    if (!dialogueVoices[gender]) {
      throw new Error(`Missing dialogue gender for ${unit.id} / ${speaker}.`);
    }
    if (!speakerVoices.has(speaker)) {
      const choices = dialogueVoices[gender];
      speakerVoices.set(speaker, choices[genderUseCount[gender] % choices.length]);
      genderUseCount[gender]++;
    }
    return `<voice name="${speakerVoices.get(speaker)}">${escapeSsml(english)}</voice>`;
  });
  return `<speak>${turns.join('<break time="450ms"/>')}</speak>`;
};
const dialogueTracks = globalThis.ENGLISH_COURSE.units.map((unit) => [
  `en-${unit.id}.mp3`,
  { ssml: buildMultiVoiceSsml(unit), voice }
]);
const joinSpeechExamples = (examples) => examples
  .map((example) => {
    const text = example.trim();
    return /[.!?…]$/u.test(text) ? text : `${text}.`;
  })
  .join(" ");
const courseUnitsById = new Map(globalThis.ENGLISH_COURSE.units.map((unit) => [unit.id, unit]));
const masteryTracks = globalThis.ENGLISH_MASTERY.units.flatMap((unit) => [
  [`en-${unit.id}-reading.mp3`, { ssml: buildMultiVoiceSsml(courseUnitsById.get(unit.id)), voice }],
  [`en-${unit.id}-pronunciation.mp3`, joinSpeechExamples(unit.pronunciation.examples)],
  [`en-${unit.id}-dictation.mp3`, unit.dictation.text]
]);
const pronunciationExampleTracks = globalThis.ENGLISH_MASTERY.units.flatMap((unit) =>
  unit.pronunciation.examples.map((example, index) => [
    `en-${unit.id}-pronunciation-${index + 1}.mp3`,
    example.trim()
  ])
);
const grammarTracks = globalThis.ENGLISH_COURSE.units.flatMap((unit) =>
  unit.grammar.examples.map((example, index) => [
    `en-${unit.id}-grammar-${index + 1}.mp3`,
    example.trim()
  ])
);
const vocabularyItems = [...new Map(
  globalThis.ENGLISH_COURSE.units
    .flatMap((unit) => unit.vocabulary)
    .map(([word, , example]) => [word.toLocaleLowerCase("en-GB"), { word, example }])
).values()];
const vocabularyTracks = vocabularyItems.map(({ word, example }, index) => [
  `en-vocab-${String(index + 1).padStart(3, "0")}.mp3`,
  `${word}. ${example}`
]);
const tracks = [...generalTracks, ...readingTracks, ...dialogueTracks, ...masteryTracks, ...pronunciationExampleTracks, ...grammarTracks, ...vocabularyTracks];
const dialogueFileNames = new Set(dialogueTracks.map(([fileName]) => fileName));
const generationTracks = process.argv.includes("--pronunciation-only")
  ? tracks.filter(([fileName]) => fileName.includes("-pronunciation"))
  : process.argv.includes("--dialogues-only")
    ? dialogueTracks
    : process.argv.includes("--guided-readings-only")
      ? masteryTracks.filter(([fileName]) => /en-\d{2}-reading\.mp3$/u.test(fileName))
    : process.argv.includes("--grammar-only")
      ? grammarTracks
    : process.argv.includes("--non-dialogues-only")
      ? tracks.filter(([fileName]) => !dialogueFileNames.has(fileName))
    : tracks;

if (process.argv.includes("--dry-run")) {
  process.stdout.write(`Validated ${tracks.length} tracks for ${[voice.name, ...dialogueVoices.female, ...dialogueVoices.male].filter((name, index, names) => names.indexOf(name) === index).join(", ")}; ${generationTracks.length} selected. No API request was sent.\n`);
  process.exit(0);
}

function getAdcPath() {
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    return process.env.GOOGLE_APPLICATION_CREDENTIALS;
  }

  return process.platform === "win32"
    ? path.join(process.env.APPDATA || path.join(os.homedir(), "AppData", "Roaming"), "gcloud", "application_default_credentials.json")
    : path.join(process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config"), "gcloud", "application_default_credentials.json");
}

async function getAccessTokenFromAdc() {
  const credentials = JSON.parse(await readFile(getAdcPath(), "utf8"));
  if (credentials.type !== "authorized_user") {
    throw new Error(`Unsupported ADC credential type: ${credentials.type || "unknown"}`);
  }

  const response = await fetch(credentials.token_uri || "https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: credentials.client_id,
      client_secret: credentials.client_secret,
      refresh_token: credentials.refresh_token,
      grant_type: "refresh_token"
    })
  });

  if (!response.ok) {
    throw new Error(`ADC token refresh failed: ${response.status} ${await response.text()}`);
  }

  const result = await response.json();
  if (!result.access_token) {
    throw new Error("ADC token refresh returned no access token.");
  }

  return {
    accessToken: result.access_token,
    quotaProject: credentials.quota_project_id
  };
}

async function getGoogleAuth() {
  if (process.env.GOOGLE_CLOUD_ACCESS_TOKEN) {
    return {
      accessToken: process.env.GOOGLE_CLOUD_ACCESS_TOKEN.trim(),
      quotaProject: process.env.GOOGLE_CLOUD_QUOTA_PROJECT || process.env.GOOGLE_CLOUD_PROJECT
    };
  }

  try {
    return await getAccessTokenFromAdc();
  } catch (adcError) {
    try {
      const command = process.platform === "win32" ? "gcloud.cmd" : "gcloud";
      return {
        accessToken: execFileSync(command, ["auth", "application-default", "print-access-token"], {
          encoding: "utf8",
          stdio: ["ignore", "pipe", "pipe"],
          shell: process.platform === "win32"
        }).trim(),
        quotaProject: process.env.GOOGLE_CLOUD_QUOTA_PROJECT || process.env.GOOGLE_CLOUD_PROJECT
      };
    } catch (gcloudError) {
      throw new Error(
        `No Google Cloud access token is available. ADC error: ${adcError.message}. gcloud error: ${gcloudError.message}`
      );
    }
  }
}

async function synthesize(fileName, content, auth) {
  const headers = {
    Authorization: `Bearer ${auth.accessToken}`,
    "Content-Type": "application/json"
  };
  if (auth.quotaProject) {
    headers["x-goog-user-project"] = auth.quotaProject;
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({
      input: typeof content === "string" ? { text: content } : { ssml: content.ssml },
      voice: typeof content === "string" ? voice : content.voice,
      audioConfig: { audioEncoding: "MP3", speakingRate: 0.92, pitch: 0 }
    })
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Google Cloud TTS failed for ${fileName}: ${response.status} ${details}`);
  }

  const result = await response.json();
  if (!result.audioContent) {
    throw new Error(`Google Cloud TTS returned no audio for ${fileName}.`);
  }

  await writeFile(path.join(audioDirectory, fileName), Buffer.from(result.audioContent, "base64"));
  process.stdout.write(`Generated ${fileName}\n`);
}

await mkdir(audioDirectory, { recursive: true });
const auth = await getGoogleAuth();
const onlyMissing = process.argv.includes("--only-missing");
let generatedCount = 0;
let skippedCount = 0;

for (const [fileName, content] of generationTracks) {
  if (onlyMissing && existsSync(path.join(audioDirectory, fileName))) {
    skippedCount++;
    continue;
  }
  await synthesize(fileName, content, auth);
  generatedCount++;
}

const provenance = {
  provider: "Google Cloud Text-to-Speech",
  serviceEndpoint: endpoint,
  languageCode: voice.languageCode,
  voiceName: voice.name,
  dialogueVoiceNames: {
    female: dialogueVoices.female,
    male: dialogueVoices.male
  },
  generatedAt: new Date().toISOString(),
  trackCount: tracks.length,
  usageBasis: "Google Cloud documentation permits using audio data files created with Cloud Text-to-Speech in applications and media, subject to the Google Cloud Platform Terms of Service and applicable law.",
  trackBreakdown: {
    generalPractice: generalTracks.length,
    levelReadings: readingTracks.length,
    dialogues: dialogueTracks.length,
    masteryActivities: masteryTracks.length,
    pronunciationExamples: pronunciationExampleTracks.length,
    grammarExamples: grammarTracks.length,
    vocabulary: vocabularyTracks.length
  },
  generator: "scripts/generate-google-tts.mjs",
  terms: "https://cloud.google.com/terms",
  documentation: "https://docs.cloud.google.com/text-to-speech/docs/basics"
};

await writeFile(
  path.join(audioDirectory, "provenance.json"),
  `${JSON.stringify(provenance, null, 2)}\n`,
  "utf8"
);
process.stdout.write(`Audio build complete: ${generatedCount} generated, ${skippedCount} existing tracks kept, ${generationTracks.length} selected, ${tracks.length} course tracks total.\n`);
