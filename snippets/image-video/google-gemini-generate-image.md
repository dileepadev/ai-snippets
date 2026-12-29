---
title: Generate an image with Nano Banana
provider: Google
product: Nano Banana (Gemini API)
description: One image from a text prompt through the Interactions API, decoded from base64 and saved to a file.
model_types: [image]
source: https://aistudio.google.com/docs/image-generation#image-generation-text-to-image
verified: 2026-12-29
packages:
  python: google-genai==3.12.0
  typescript: "@google/genai@3.12.0"
resources:
  - label: Image generation docs
    url: https://aistudio.google.com/docs/image-generation
  - label: Migrating from Imagen
    url: https://aistudio.google.com/docs/imagen
  - label: Python SDK
    url: https://github.com/googleapis/python-genai
  - label: JavaScript SDK
    url: https://github.com/googleapis/js-genai
prerequisites: ["Install the Google Gen AI SDK for your chosen language, or use cURL.", "Configure GEMINI_API_KEY and access to the model in the example.", "Run the example from a directory you can write to."]
expected_output: "The SDK examples save a PNG file; cURL returns JSON with the image as base64 data."
caveat: "Google has shut down the Imagen models and points to Nano Banana instead. Generated images carry a SynthID watermark."
tags: ["generation", "multimodal"]
---

```python
from google import genai
from PIL import Image
import base64

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme",
)

with open("generated_image.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))
```

```javascript
import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";

async function main() {

  const ai = new GoogleGenAI({});

  const prompt =
    "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme";

  const interaction = await ai.interactions.create({
    model: "gemini-nano-banana-3",
    input: prompt,
  });
  const generatedImage = interaction.output_image;
  if (generatedImage) {
    if (generatedImage && generatedImage.data) {
    const buffer = Buffer.from(generatedImage.data, "base64");
    fs.writeFileSync("gemini-native-image.png", buffer);
  }
    console.log("Image saved as gemini-native-image.png");
  }
}

await main();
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
        .model(Model.of("gemini-nano-banana-3"))
        .input(
            InteractionsInput.of(
                "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme"))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

if (interaction.outputImage().isPresent()
    && interaction.outputImage().get().data().isPresent()) {
  byte[] imageBytes =
      Base64.getDecoder().decode(interaction.outputImage().get().data().get());
  Files.write(Paths.get("generated_image.png"), imageBytes);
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
            Model: interactions.Model("gemini-nano-banana-3"),
            Input: interactions.NewInteractionsInput("Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme"),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputImage != nil && res.Interaction.OutputImage.Data != nil {
        imageBytes, err := base64.StdEncoding.DecodeString(*res.Interaction.OutputImage.Data)
        if err != nil {
            log.Fatal(err)
        }
        if err := os.WriteFile("generated_image.png", imageBytes, 0644); err != nil {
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
    Model = "gemini-nano-banana-3",
    Input = InteractionsInput.CreateStr(
        "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme"),
});

var data = response.Interaction?.OutputImage?.Data;
if (data != null)
{
    await File.WriteAllBytesAsync("generated_image.png", Convert.FromBase64String(data));
}
```

```bash
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-nano-banana-3",
    "input": [
      {"type": "text", "text": "Create a picture of a nano banana dish in a fancy restaurant with a Gemini theme"}
    ]
  }'
```
