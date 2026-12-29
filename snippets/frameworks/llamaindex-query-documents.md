---
title: Index a folder and query it
provider: LlamaIndex
product: LlamaIndex (Python)
description: Read a directory, build an in-memory vector index, and ask a question about its contents.
model_types: [llm, embeddings]
source: https://github.com/run-llama/llama_index/blob/main/README.md#-example-usage
verified: 2026-12-29
packages:
  python: llama-index==0.14.26
resources:
  - label: Documentation
    url: https://developers.llamaindex.ai/python/framework
  - label: Repository
    url: https://github.com/run-llama/llama_index
  - label: Examples
    url: https://github.com/run-llama/llama_index/tree/main/docs/examples
tags: [rag]
prerequisites: ["Install llama-index, or llama-index-core with the OpenAI LLM and embedding integrations.", "Provide an OpenAI API key and a directory of documents the reader can load."]
expected_output: "The query call returns a response object with an answer about the indexed documents. The example does not print it."
caveat: "Replace the YOUR_OPENAI_API_KEY, YOUR_DATA_DIRECTORY, and YOUR_QUESTION placeholders, and keep real keys out of source files. The query block continues from the first one. Check the default embedding and model settings before indexing private documents."
---

```python
import os

os.environ["OPENAI_API_KEY"] = "YOUR_OPENAI_API_KEY"

from llama_index.core import VectorStoreIndex, SimpleDirectoryReader

documents = SimpleDirectoryReader("YOUR_DATA_DIRECTORY").load_data()
index = VectorStoreIndex.from_documents(documents)
```

To query, from the same section:

```python
query_engine = index.as_query_engine()
query_engine.query("YOUR_QUESTION")
```
