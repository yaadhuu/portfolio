# Proposed configuration additions — not applied

Merge the following into C:/Users/YEADH/.codex/config.toml only after separate owner approval and validation against installed Codex help. Preserve existing settings.

```diff
+[skills]
+max_context_tokens = 6000
+
+[mcp_servers.playwright]
+command = "npx"
+args = ["@playwright/mcp@latest"]
+
+[mcp_servers.shadcn]
+command = "npx"
+args = ["shadcn@latest", "mcp"]
```

Requested global playwright-cli update also awaits approval. Existing version 0.1.25 was used. API_KEY_21ST is absent, so optional 21st.dev setup was skipped.

Validation on 2026-12-04: the installed CLI accepted the proposed skills setting using a temporary override with codex app-server --strict-config --print-startup-config. No persistent changes applied.
