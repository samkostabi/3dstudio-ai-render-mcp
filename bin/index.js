#!/usr/bin/env node
// 3Dstudio.co AI Render MCP: runs mcp-remote against the hosted server, so any stdio MCP client can use it.
// mcp-remote opens the browser once for the 3Dstudio.co sign-in (OAuth with PKCE) and keeps the token on this machine.
"use strict";
const { spawn } = require("node:child_process");
const path = require("node:path");
const fs = require("node:fs");

const SERVER = process.env.TDS_AI_RENDER_MCP_URL || "https://app.3dstudio.co/api/mcp/auth";

function proxyPath() {
  // mcp-remote has no "main" or "exports", so resolve its package.json and read the bin from there.
  const pj = require.resolve("mcp-remote/package.json");
  const pkg = JSON.parse(fs.readFileSync(pj, "utf8"));
  const bin = typeof pkg.bin === "string" ? pkg.bin : pkg.bin && pkg.bin["mcp-remote"];
  if (!bin) throw new Error("mcp-remote has no bin entry");
  return path.join(path.dirname(pj), bin);
}

const child = spawn(process.execPath, [proxyPath(), SERVER, ...process.argv.slice(2)], { stdio: "inherit" });
child.on("exit", (code, signal) => (signal ? process.kill(process.pid, signal) : process.exit(code ?? 0)));
for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => child.kill(s));
