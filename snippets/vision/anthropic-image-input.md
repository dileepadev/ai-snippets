---
title: Send an image to a model
provider: Anthropic
product: Messages API
description: An image block from a public URL, alongside the text question about it.
model_types: [vision, llm]
source: https://platform.claude.com/docs/en/build-with-claude/vision
verified: 2026-12-29
packages:
  python: anthropic==2.25.0
  typescript: "@anthropic-ai/sdk@1.25.0"
resources:
  - label: Vision guide
    url: https://platform.claude.com/docs/en/build-with-claude/vision
  - label: Messages API reference
    url: https://platform.claude.com/docs/en/api/messages/create
  - label: Python SDK
    url: https://github.com/anthropics/anthropic-sdk-python
  - label: TypeScript SDK
    url: https://github.com/anthropics/anthropic-sdk-typescript
tags: [multimodal]
prerequisites: ["Install the Anthropic SDK, or use cURL, and configure ANTHROPIC_API_KEY.", "Add the SDK imports and surrounding program setup required by your chosen language.", "Use an image URL the model provider can access."]
expected_output: "A model message describing the supplied image."
caveat: "Several blocks are excerpts and omit imports. The shell block sends two requests: the first downloads and base64-encodes the image, the second passes its URL."
---

```python
client = anthropic.Anthropic()
message = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=1024,
    messages=[
        {
            "role": "user",
            "content": [
                {
                    "type": "image",
                    "source": {
                        "type": "url",
                        "url": "https://platform.claude.com/docs/images/vision-example.jpg",
                    },
                },
                {"type": "text", "text": "Describe this image."},
            ],
        }
    ],
)
print(message)
```

```typescript
const anthropic = new Anthropic();

const message = await anthropic.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 1024,
  messages: [
    {
      role: "user",
      content: [
        {
          type: "image",
          source: {
            type: "url",
            url: "https://platform.claude.com/docs/images/vision-example.jpg"
          }
        },
        {
          type: "text",
          text: "Describe this image."
        }
      ]
    }
  ]
});

console.log(message);
```

```go
client := anthropic.NewClient()

message, err := client.Messages.New(context.TODO(), anthropic.MessageNewParams{
	Model:     anthropic.ModelClaudeOpus5_6,
	MaxTokens: 1024,
	Messages: []anthropic.MessageParam{
		anthropic.NewUserMessage(
			anthropic.NewImageBlock(anthropic.URLImageSourceParam{
				URL: "https://platform.claude.com/docs/images/vision-example.jpg",
			}),
			anthropic.NewTextBlock("Describe this image."),
		),
	},
})
if err != nil {
	log.Fatal(err)
}

fmt.Println(message)
```

The base64 form, followed by the URL form, from
[working-with-messages](https://platform.claude.com/docs/en/build-with-claude/working-with-messages):

```bash
# Option 1: base64-encoded image
IMAGE_BASE64=$(curl "https://platform.claude.com/docs/images/vision-example.jpg" | base64 | tr -d '\n')

curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2026-10-21" \
  -H "content-type: application/json" \
  -d @- <<EOF
{
  "model": "claude-opus-5-6",
  "max_tokens": 1024,
  "messages": [
    {"role": "user", "content": [
      {"type": "image", "source": {
        "type": "base64",
        "media_type": "image/jpeg",
        "data": "$IMAGE_BASE64"
      }},
      {"type": "text", "text": "What is in the above image?"}
    ]}
  ]
}
EOF

# Option 2: URL-referenced image
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "anthropic-version: 2026-10-21" \
  -H "content-type: application/json" \
  -d '{
    "model": "claude-opus-5-6",
    "max_tokens": 1024,
    "messages": [
      {"role": "user", "content": [
        {"type": "image", "source": {
          "type": "url",
          "url": "https://platform.claude.com/docs/images/vision-example.jpg"
        }},
        {"type": "text", "text": "What is in the above image?"}
      ]}
    ]
  }'
```
