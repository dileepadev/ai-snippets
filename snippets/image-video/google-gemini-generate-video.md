---
title: Generate a video with Gemini Omni
provider: Google
product: Gemini Omni (Gemini API)
description: A short clip with audio from a text prompt through the Interactions API, saved as an MP4.
model_types: [video]
source: https://aistudio.google.com/docs/omni#text-to-video-generation
verified: 2026-12-29
packages:
  python: google-genai==3.12.0
  typescript: "@google/genai@3.12.0"
resources:
  - label: Gemini Omni docs
    url: https://aistudio.google.com/docs/omni
  - label: Video generation overview
    url: https://aistudio.google.com/docs/video
  - label: Python SDK
    url: https://github.com/googleapis/python-genai
  - label: JavaScript SDK
    url: https://github.com/googleapis/js-genai
prerequisites: ["Install the Google Gen AI SDK for your chosen language, or use cURL.", "Configure Gemini API credentials and access to the model in the example. The cURL command reads API_KEY.", "Run the example from a directory you can write to."]
expected_output: "The SDK examples save marble.mp4; cURL returns JSON with the video data."
caveat: "Google shut down the Veo 3.1 preview models in the Gemini API on October 22, 2026 and points to Gemini Omni Flash instead."
tags: ["generation", "multimodal"]
---

```python
import base64
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-omni-1.2-flash",
    input="A marble rolling fast on a chain reaction style track, continuous smooth shot."
)
with open("marble.mp4", "wb") as f:
    f.write(base64.b64decode(interaction.output_video.data))
```

```javascript
import { GoogleGenAI } from '@google/genai';
import * as fs from 'fs';
const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: 'gemini-omni-1.2-flash',
  input: 'A marble rolling fast on a chain reaction style track, continuous smooth shot.',
});

if (interaction.output_video?.data) {
  fs.writeFileSync('marble.mp4', Buffer.from(interaction.output_video.data, 'base64'));
}
```

```java
import com.google.genai.Client;
import com.google.genai.gaos.models.interactions.CreateModelInteraction;
import com.google.genai.gaos.models.interactions.Interaction;
import com.google.genai.gaos.models.interactions.InteractionsInput;
import com.google.genai.gaos.models.interactions.Model;
import com.google.genai.gaos.models.operations.CreateInteractionRequestBody;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Base64;

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-omni-1.2-flash"))
        .input(
            InteractionsInput.of(
                "A marble rolling fast on a chain reaction style track, continuous smooth shot."))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.outputVideo().isPresent() && interaction.outputVideo().get().data().isPresent()) {
  byte[] videoBytes = Base64.getDecoder().decode(interaction.outputVideo().get().data().get());
  Files.write(Paths.get("marble.mp4"), videoBytes);
}
```

```go
package main

import (
    "context"
    "encoding/base64"
    "log"
    "os"

    "google.golang.org/genai"
    "google.golang.org/genai/interactions/models/interactions"
    "google.golang.org/genai/interactions/models/operations"
)

func main() {
    ctx := context.Background()
    client, err := genai.NewClient(ctx, nil)
    if err != nil {
        log.Fatal(err)
    }

    res, err := client.Interactions.Create(ctx, operations.CreateInteractionRequest{
        Body: operations.NewCreateInteractionRequestBody(interactions.CreateModelInteraction{
            Model: interactions.Model("gemini-omni-1.2-flash"),
            Input: interactions.NewInteractionsInput(
                "A marble rolling fast on a chain reaction style track, continuous smooth shot.",
            ),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputVideo != nil && res.Interaction.OutputVideo.Data != nil {
        videoBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputVideo.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("marble.mp4", videoBytes, 0644); err != nil {
            log.Fatal(err)
        }
    }
}
```

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-omni-1.2-flash",
    Input = InteractionsInput.CreateStr(
        "A marble rolling fast on a chain reaction style track, continuous smooth shot."),
});

if (response.Interaction?.OutputVideo?.Data != null)
{
    var videoBytes = Convert.FromBase64String(response.Interaction.OutputVideo.Data);
    await File.WriteAllBytesAsync("marble.mp4", videoBytes);
}
```

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions?key=$API_KEY" \
-H "Content-Type: application/json" \
-d '{
 "model": "gemini-omni-1.2-flash",
 "input": "A marble rolling fast on a chain reaction style track, continuous smooth shot."
}'
```
