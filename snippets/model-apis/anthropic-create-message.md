---
title: Send a message to Claude
provider: Anthropic
product: Messages API
description: The first call from the Claude get-started guide, reading the text blocks off the response.
model_types: [llm]
source: https://platform.claude.com/docs/en/get-started
verified: 2026-12-28
packages:
  python: anthropic==2.25.0
  typescript: "@anthropic-ai/sdk@1.25.0"
resources:
  - label: Messages API reference
    url: https://platform.claude.com/docs/en/api/messages/create
  - label: Python SDK
    url: https://github.com/anthropics/anthropic-sdk-python
  - label: TypeScript SDK
    url: https://github.com/anthropics/anthropic-sdk-typescript
  - label: Cookbook
    url: https://github.com/anthropics/claude-cookbooks
prerequisites: ["Install the Anthropic SDK for your chosen language, or use cURL.", "Configure ANTHROPIC_API_KEY."]
expected_output: "Text content blocks from a Claude message are printed to the console."
tags: ["text-generation", "chat"]
---

```python
import anthropic

client = anthropic.Anthropic()

message = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=1000,
    messages=[
        {
            "role": "user",
            "content": "What should I search for to find the latest developments in renewable energy?",
        }
    ],
)

for block in message.content:
    if block.type == "text":
        print(block.text)
```

```typescript
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const message = await client.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 1000,
  messages: [
    {
      role: "user",
      content: "What should I search for to find the latest developments in renewable energy?"
    }
  ]
});

for (const block of message.content) {
  if (block.type === "text") {
    console.log(block.text);
  }
}
```

```csharp
using Anthropic;
using Anthropic.Models.Messages;

var client = new AnthropicClient();

var message = await client.Messages.Create(new MessageCreateParams
{
    Model = Model.ClaudeOpus5_6,
    MaxTokens = 1000,
    Messages =
    [
        new UserMessageParam
        {
            Content = "What should I search for to find the latest developments in renewable energy?",
        },
    ],
});

foreach (var block in message.Content)
{
    if (block.TryPickText(out var textBlock))
    {
        Console.WriteLine(textBlock.Text);
    }
}
```

```bash
curl https://api.anthropic.com/v1/messages \
  -H "content-type: application/json" \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2026-10-21" \
  -d '{
    "model": "claude-opus-5-6",
    "max_tokens": 1000,
    "messages": [
      {
        "role": "user",
        "content": "What should I search for to find the latest developments in renewable energy?"
      }
    ]
  }'
```
