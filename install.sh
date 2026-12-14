#!/usr/bin/env bash
# Installs these agents and skills globally (~/.claude) so every project can use them.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$HOME/.claude/agents" "$HOME/.claude/skills"
cp -R "$here/.claude/agents/." "$HOME/.claude/agents/"
cp -R "$here/.claude/skills/." "$HOME/.claude/skills/"
echo "Installed agents and skills to $HOME/.claude"
