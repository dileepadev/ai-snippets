---
title: Generate speech from text
provider: ElevenLabs
product: Text to Speech API
description: Converting a line of text with a named voice, then playing it.
model_types: [speech]
source: https://elevenlabs.io/docs/eleven-api/quickstart
verified: 2026-12-29
packages:
  python: elevenlabs==2.86.0
  typescript: "@elevenlabs/elevenlabs-js@2.86.0"
resources:
  - label: API reference
    url: https://elevenlabs.io/docs/api-reference
  - label: Quickstart
    url: https://elevenlabs.io/docs/eleven-api/quickstart
  - label: Python SDK
    url: https://github.com/elevenlabs/elevenlabs-python
  - label: JavaScript SDK
    url: https://github.com/elevenlabs/elevenlabs-js
tags: [tts]
prerequisites: ["Install the ElevenLabs SDK and the dotenv package used by your example.", "Configure ELEVENLABS_API_KEY and access to the chosen voice.", "Follow the SDK playback setup for your operating system."]
expected_output: "The first example plays the generated speech locally. The streaming example prints the size of each audio chunk."
caveat: "The streaming example counts bytes instead of playing them; send each chunk to your own player. Check model and voice access for your account."
---

```python
import os

from dotenv import load_dotenv
from elevenlabs.client import ElevenLabs
from elevenlabs.play import play

load_dotenv()

elevenlabs = ElevenLabs(
    api_key=os.getenv("ELEVENLABS_API_KEY"),
)

audio = elevenlabs.text_to_speech.convert(
    text="The first move is what sets everything in motion.",
    voice_id="JBFqnCBsd6RMkjVDRZzb",  # "George" - browse voices at elevenlabs.io/app/voice-library
    model_id="eleven_v4",
    output_format="mp3_44100_128",
)

play(audio)
```

```typescript
import { ElevenLabsClient, play } from "@elevenlabs/elevenlabs-js";
import "dotenv/config";

const elevenlabs = new ElevenLabsClient();
const audio = await elevenlabs.textToSpeech.convert(
  "JBFqnCBsd6RMkjVDRZzb", // "George" - browse voices at elevenlabs.io/app/voice-library
  {
    text: "The first move is what sets everything in motion.",
    modelId: "eleven_v4",
    outputFormat: "mp3_44100_128",
  }
);

await play(audio);
```

Streaming the audio instead, from
[the streaming reference](https://elevenlabs.io/docs/api-reference/streaming):

```python
import os

from dotenv import load_dotenv
from elevenlabs.client import ElevenLabs

load_dotenv()

elevenlabs = ElevenLabs(
    api_key=os.getenv("ELEVENLABS_API_KEY"),
)

audio_stream = elevenlabs.text_to_speech.stream(
    voice_id="JBFqnCBsd6RMkjVDRZzb",
    text="Today is a wonderful day to build something people love!",
    model_id="eleven_v4",
    output_format="mp3_44100_128",
)

for chunk in audio_stream:
    # Send each chunk to your player or client
    print(f"Received {len(chunk)} bytes")
```
