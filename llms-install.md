# Installing the 3Dstudio.co AI Render MCP server (for AI agents)

This guide is for an AI agent, such as Cline, that sets up the server for a user. The server is hosted, so you install nothing:
you add one entry to the MCP settings, and the user signs in once in the browser.

- Server URL: `https://app.3dstudio.co/api/mcp/auth`
- Transport: Streamable HTTP
- Auth: OAuth 2.1 with PKCE and dynamic client registration (scope `render`). There is no API key to ask the user for.

## Step 1: add the server

### Option A, recommended: the remote server

Add this under `mcpServers` in the MCP settings file. For Cline, that is `cline_mcp_settings.json`, or use
MCP Servers > Remote Servers with the transport "Streamable HTTP".

```json
{
  "mcpServers": {
    "3dstudio-ai-render": {
      "type": "streamableHttp",
      "url": "https://app.3dstudio.co/api/mcp/auth",
      "disabled": false
    }
  }
}
```

Set `"type": "streamableHttp"` explicitly. In Cline a `url` entry without a type is treated as SSE, and this server does not
serve SSE.

### Option B: the stdio bridge, for clients that only run local commands

This needs Node.js 18 or later. mcp-remote proxies stdio to the hosted server and runs the browser sign-in itself.

```json
{
  "mcpServers": {
    "3dstudio-ai-render": {
      "command": "npx",
      "args": ["-y", "mcp-remote@0.19.1", "https://app.3dstudio.co/api/mcp/auth"],
      "disabled": false
    }
  }
}
```

## Step 2: sign in

The first connection gets HTTP 401 with a `WWW-Authenticate` header that points to the protected-resource metadata. The client
then discovers the authorization server (`https://app.3dstudio.co`) and registers itself.

- In Cline, click **Authenticate** on the server when it shows as needing auth. A browser window opens.
- With Option B, mcp-remote opens the browser by itself and listens on a localhost callback port.

Ask the user to sign in to 3Dstudio.co in that window (email link or Google) and approve access. A new account is created on
first sign-in. Don't ask the user for a password, token or key in chat: the sign-in happens only in the browser.

## Step 3: check it works

1. List the tools. There are 26, including `render_screenshot`, `change_render`, `relight`, `get_credits` and `list_renders`.
2. Call `get_credits` with no arguments. It reads the account's remaining render credits and spends nothing. A normal reply
   means the sign-in worked.
3. To make a first render, call `render_screenshot` with one image of the user's model view, room photo, sketch or floor plan.
   Pass it as `image_url` (a public HTTPS link). If the image is only on the user's computer, call `start_upload` first: it
   returns a link where the user uploads the file. A render uses the account's credits; the first render on a new account is
   free, with no credit card.

## Troubleshooting

- **401 after sign-in:** re-run the authorization (Cline: Authenticate again; mcp-remote: delete `~/.mcp-auth` and restart).
- **"SSE" errors in Cline:** the entry is missing `"type": "streamableHttp"`.
- **Out of credits:** the tool reply says how to get more; plans and packs are on https://app.3dstudio.co/pricing.

Support: hello@3dstudio.co, or an issue in https://github.com/samkostabi/3dstudio-ai-render-mcp.
