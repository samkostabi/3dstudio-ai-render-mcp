# 3Dstudio.co AI Render MCP server

[![samkostabi/3dstudio-ai-render-mcp MCP server](https://glama.ai/mcp/servers/samkostabi/3dstudio-ai-render-mcp/badges/score.svg)](https://glama.ai/mcp/servers/samkostabi/3dstudio-ai-render-mcp)

Photoreal architectural renders inside your AI assistant. Send a SketchUp, Revit, Archicad, Rhino or 3ds Max view, a sketch, a room
photo or a floor plan, and get a render back. Then change it, relight it, show another angle, or animate it.

- Hosted MCP server: `https://app.3dstudio.co/api/mcp/auth` (streamable HTTP, OAuth 2.1 with PKCE, scope `render`)
- MCP Registry: `co.3dstudio.app/ai-render`
- Glama: [glama.ai/mcp/servers/samkostabi/3dstudio-ai-render-mcp](https://glama.ai/mcp/servers/samkostabi/3dstudio-ai-render-mcp) (tools, score and related servers)
- Made by [3Dstudio.co](https://3dstudio.co), an architectural visualization studio since 2013

First look in under 10 seconds. Your first render is free, with no credit card. Paid plans (Lite, Pro, Max) are on
[app.3dstudio.co/pricing](https://app.3dstudio.co/pricing).

## Connect

The first time you use it, a browser window asks you to sign in to 3Dstudio.co. Renders are saved in your 3Dstudio.co library.

### Clients that take a remote URL (Claude, Claude Code, Cline, Cursor, VS Code, Windsurf)

Use the hosted server directly. Nothing to install.

**Claude Code**

```bash
claude mcp add --transport http 3dstudio-ai-render https://app.3dstudio.co/api/mcp/auth
```

**Claude (web and desktop):** Settings > Connectors > Add custom connector, URL `https://app.3dstudio.co/api/mcp/auth`.

**Cline** (`cline_mcp_settings.json`, or MCP Servers > Remote Servers > Streamable HTTP), then click Authenticate

```json
{
  "mcpServers": {
    "3dstudio-ai-render": { "type": "streamableHttp", "url": "https://app.3dstudio.co/api/mcp/auth" }
  }
}
```

**Cursor** (`~/.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "3dstudio-ai-render": { "url": "https://app.3dstudio.co/api/mcp/auth" }
  }
}
```

**VS Code** (`.vscode/mcp.json`)

```json
{
  "servers": {
    "3dstudio-ai-render": { "type": "http", "url": "https://app.3dstudio.co/api/mcp/auth" }
  }
}
```

### Clients that run a local command (stdio)

[mcp-remote](https://github.com/geelen/mcp-remote) bridges stdio to the hosted server and runs the browser sign-in. It needs Node.js 18 or later.

**Claude Desktop** (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "3dstudio-ai-render": {
      "command": "npx",
      "args": ["-y", "mcp-remote@0.19.1", "https://app.3dstudio.co/api/mcp/auth"]
    }
  }
}
```

**Codex** (`~/.codex/config.toml`)

```toml
[mcp_servers.3dstudio-ai-render]
command = "npx"
args = ["-y", "mcp-remote@0.19.1", "https://app.3dstudio.co/api/mcp/auth"]
```

Agents that set this up for a user: see [llms-install.md](llms-install.md).

### ChatGPT

3Dstudio.co AI Render is also a ChatGPT app. Search for "3Dstudio.co" in ChatGPT's apps.

## Tools

| Tool | What it does |
|---|---|
| `render_screenshot` | Render a 3D model view, room photo, sketch or floor plan |
| `start_upload` | Get an upload link when the image can't be attached |
| `render_options` | Up to four styles of one image side by side |
| `list_looks` | Render styles and light presets |
| `describe_image` | Describe an image and suggest looks |
| `change_render` | Edit a finished render in words |
| `fix_area` | Change one named part, such as the sofa or the floor |
| `relight` | Dusk, golden hour, night, overcast, winter |
| `other_view` | The same design from another camera angle |
| `extend_render` | Widen or extend the frame |
| `colour_variants` | Compare colour schemes |
| `redesign_room` | Redesign an interior room photo |
| `stage_room` | Virtually stage an empty room |
| `upscale_hd` | Export a saved render in 4K |
| `animate_render` / `get_animation` | A short camera-motion video of a render |
| `render_cad_plan` | Open and render a DWG or DXF floor plan |
| `render_model_file` | Open and render IFC, GLB, glTF, OBJ, STEP and other 3D files |
| `render_stl_product` | Product shot from an STL |
| `rerun_render` | Repeat an eligible render |
| `list_renders` / `get_render` | Find and reopen earlier renders |
| `get_credits` | Render credits left |
| `cancel_render` | Cancel a queued job |
| `send_feedback` | Feature requests and bug reports to the team |

## Privacy

Your images and renders stay in your 3Dstudio.co account. See the [privacy policy](https://app.3dstudio.co/privacy) and [terms](https://app.3dstudio.co/terms).

## Support

Open an issue here, or write to hello@3dstudio.co.

## License

MIT, for the code in this repository. The hosted service has its own terms.
