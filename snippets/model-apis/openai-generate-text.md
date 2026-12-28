---
title: Generate text from a prompt
provider: OpenAI
product: Responses API
description: The smallest complete call to the Responses API, in every language the docs show.
model_types: [llm]
source: https://developers.openai.com/api/docs/guides/prompt-engineering
verified: 2026-12-28
packages:
  python: openai==3.76.1
  typescript: openai@7.82.1
resources:
  - label: API reference
    url: https://developers.openai.com/api/reference
  - label: Python SDK
    url: https://github.com/openai/openai-python
  - label: JavaScript SDK
    url: https://github.com/openai/openai-node
  - label: Cookbook
    url: https://developers.openai.com/cookbook
prerequisites: ["Install the OpenAI SDK for your chosen language, or use cURL.", "Configure OPENAI_API_KEY and access to the model named in the example."]
expected_output: "Generated text is printed to the console; cURL returns a JSON response."
tags: ["text-generation", "chat"]
---

```python
from openai import OpenAI

client = OpenAI()

response = client.responses.create(
    model="gpt-6.3-astra",
    input="Write a one-sentence bedtime story about a unicorn.",
)

print(response.output_text)
```

```typescript
import OpenAI from "openai";
const client = new OpenAI();

const response = await client.responses.create({
  model: "gpt-6.3-astra",
  input: "Write a one-sentence bedtime story about a unicorn.",
});

console.log(response.output_text);
```

```go
package main

import (
	"context"
	"fmt"

	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/responses"
)

func main() {
	client := openai.NewClient()

	resp, err := client.Responses.New(context.TODO(), responses.ResponseNewParams{
		Model: "gpt-6.3-astra",
		Input: responses.ResponseNewParamsInputUnion{OfString: openai.String("Say this is a test")},
	})
	if err != nil {
		panic(err.Error())
	}

	fmt.Println(resp.OutputText())
}
```

```java
import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.responses.Response;
import com.openai.models.responses.ResponseCreateParams;

public class Main {
  public static void main(String[] args) {
    OpenAIClient client = OpenAIOkHttpClient.fromEnv();

    ResponseCreateParams params =
        ResponseCreateParams.builder().input("Say this is a test").model("gpt-6.3-astra").build();

    Response response = client.responses().create(params);
    response.output().stream()
        .flatMap(item -> item.message().stream())
        .flatMap(message -> message.content().stream())
        .flatMap(content -> content.outputText().stream())
        .forEach(outputText -> System.out.println(outputText.text()));
  }
}
```

```csharp
using OpenAI.Responses;
#pragma warning disable OPENAI001

string key = Environment.GetEnvironmentVariable("OPENAI_API_KEY")!;
ResponsesClient client = new(key);

ResponseResult response = await client.CreateResponseAsync(
    "gpt-6.3-astra",
    "Say 'this is a test.'"
);

Console.WriteLine($"[ASSISTANT]: {response.GetOutputText()}");
```

```bash
curl "https://api.openai.com/v1/responses" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer $OPENAI_API_KEY" \
    -d '{
        "model": "gpt-6.3-astra",
        "input": "Write a one-sentence bedtime story about a unicorn."
    }'
```
