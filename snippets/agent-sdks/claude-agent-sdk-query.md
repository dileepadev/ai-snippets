---
title: Run a one-shot agent query
provider: Anthropic
product: Claude Agent SDK
description: The query entry point that drives the agent loop, with read tools pre-approved and file edits accepted automatically.
model_types: [llm]
source: https://code.claude.com/docs/en/agent-sdk/quickstart#build-an-agent-that-finds-and-fixes-bugs
verified: 2026-12-28
packages:
  python: claude-agent-sdk==0.2.205
  typescript: "@anthropic-ai/claude-agent-sdk@0.3.358"
resources:
  - label: Agent SDK docs
    url: https://code.claude.com/docs/en/agent-sdk/overview
  - label: Quickstart
    url: https://code.claude.com/docs/en/agent-sdk/quickstart
  - label: Python SDK
    url: https://github.com/anthropics/claude-agent-sdk-python
  - label: TypeScript SDK
    url: https://github.com/anthropics/claude-agent-sdk-typescript
tags: [agents]
prerequisites: ["Install and authenticate the Claude Agent SDK using its official quickstart.", "Create utils.py, the buggy sample file from the same quickstart, in the working directory."]
expected_output: "Claude’s text and tool calls are printed as they arrive, followed by a final result status. The agent edits utils.py in place."
caveat: "The acceptEdits permission mode lets the agent change files without asking. Run it in a folder you can restore."
---

```python
import asyncio
from claude_agent_sdk import query, ClaudeAgentOptions, AssistantMessage, ResultMessage


async def main():
    # Agentic loop: streams messages as Claude works
    async for message in query(
        prompt="Review utils.py for bugs that would cause crashes. Fix any issues you find.",
        options=ClaudeAgentOptions(
            allowed_tools=["Read", "Glob"],  # Auto-approve these tools
            permission_mode="acceptEdits",  # Auto-approve file edits
        ),
    ):
        # Print human-readable output
        if isinstance(message, AssistantMessage):
            for block in message.content:
                if hasattr(block, "text"):
                    print(block.text)  # Claude's reasoning
                elif hasattr(block, "name"):
                    print(f"Tool: {block.name}")  # Tool being called
        elif isinstance(message, ResultMessage):
            print(f"Done: {message.subtype}")  # Final result


asyncio.run(main())
```

```typescript
import { query } from "@anthropic-ai/claude-agent-sdk";

// Agentic loop: streams messages as Claude works
for await (const message of query({
  prompt: "Review utils.py for bugs that would cause crashes. Fix any issues you find.",
  options: {
    allowedTools: ["Read", "Glob"], // Auto-approve these tools
    permissionMode: "acceptEdits" // Auto-approve file edits
  }
})) {
  // Print human-readable output
  if (message.type === "assistant" && message.message?.content) {
    for (const block of message.message.content) {
      if ("text" in block) {
        console.log(block.text); // Claude's reasoning
      } else if ("name" in block) {
        console.log(`Tool: ${block.name}`); // Tool being called
      }
    }
  } else if (message.type === "result") {
    console.log(`Done: ${message.subtype}`); // Final result
  }
}
```
