---
title: Stream a chat response from a local model
provider: Ollama
product: Ollama Python library
description: Iterating chunks as the local model produces them, with the synchronous and the async client.
model_types: [slm, llm]
source: https://github.com/ollama/ollama-python/blob/main/README.md#streaming-responses
verified: 2026-12-28
packages:
  python: ollama==0.6.5
resources:
  - label: Python library
    url: https://github.com/ollama/ollama-python
  - label: Ollama docs
    url: https://docs.ollama.com
tags: [streaming]
prerequisites: ["Start Ollama and pull the gemma4 model used in these examples.", "Install the ollama Python package."]
expected_output: "Response chunks are printed as the local model generates them."
---

```python
from ollama import chat

stream = chat(
  model='gemma4',
  messages=[{'role': 'user', 'content': 'Why is the sky blue?'}],
  stream=True,
)

for chunk in stream:
  print(chunk['message']['content'], end='', flush=True)
```

The async client, from
[the same README](https://github.com/ollama/ollama-python/blob/main/README.md#async-client):

```python
import asyncio
from ollama import AsyncClient


async def chat():
  message = {'role': 'user', 'content': 'Why is the sky blue?'}
  async for part in await AsyncClient().chat(model='gemma4', messages=[message], stream=True):
    print(part['message']['content'], end='', flush=True)


asyncio.run(chat())
```
