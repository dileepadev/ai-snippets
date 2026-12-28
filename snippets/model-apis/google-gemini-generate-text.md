---
title: Generate text with Gemini
provider: Google
product: Gemini API
description: A single text-generation call through the Interactions API, using the Google Gen AI SDKs or REST.
model_types: [llm]
source: https://aistudio.google.com/docs/text-generation
verified: 2026-12-28
packages:
  python: google-genai==3.12.0
  typescript: "@google/genai@3.12.0"
resources:
  - label: Gemini API docs
    url: https://aistudio.google.com/docs
  - label: Migrating from generateContent
    url: https://aistudio.google.com/docs/migrate-to-interactions
  - label: Python SDK
    url: https://github.com/googleapis/python-genai
  - label: JavaScript SDK
    url: https://github.com/googleapis/js-genai
  - label: Cookbook
    url: https://github.com/google-gemini/cookbook
prerequisites: ["Install the Google Gen AI SDK for your chosen language, or use cURL.", "Configure GEMINI_API_KEY and access to the model in the example."]
expected_output: "A short explanation of how AI works, printed as text by the SDK examples; cURL returns a JSON interaction."
caveat: "Google recommends the Interactions API for new development. The older generateContent method is still supported and is covered in the linked migration guide."
tags: ["text-generation", "chat"]
---

```python
from google import genai

client = genai.Client()

interaction = client.interactions.create(
    model="gemini-helium",
    input="How does AI work?"
)
print(interaction.output_text)
```

```javascript
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

async function main() {
  const interaction = await ai.interactions.create({
    model: "gemini-helium",
    input: "How does AI work?",
  });
  console.log(interaction.output_text);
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

Client client = new Client();

CreateModelInteraction params =
    CreateModelInteraction.builder()
        .model(Model.of("gemini-helium"))
        .input(InteractionsInput.of("How does AI work?"))
        .build();

Interaction interaction =
    client.interactions.create(CreateInteractionRequestBody.of(params)).interaction().get();

System.out.println(interaction.outputText().orElse(""));
```

```go
package main

import (
    "context"
    "fmt"
    "log"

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
            Model: interactions.Model("gemini-helium"),
            Input: interactions.NewInteractionsInput("How does AI work?"),
        }),
    })
    if err != nil {
        log.Fatal(err)
    }

    if res.Interaction.OutputText != nil {
        fmt.Println(*res.Interaction.OutputText)
    }
}
```

```csharp
using Google.GenAI;
using Google.GenAI.Interactions.Models.Interactions;

var client = new Client();

var response = await client.Interactions.CreateAsync(new CreateModelInteraction
{
    Model = "gemini-helium",
    Input = InteractionsInput.CreateStr("How does AI work?"),
});

Console.WriteLine(response.Interaction?.OutputText);
```

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-helium",
    "input": "How does AI work?"
  }'
```
