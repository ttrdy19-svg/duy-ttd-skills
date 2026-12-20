#!/usr/bin/env node
/**
 * Repository integrity & security validator for duy-ttd-skills.
 * Checks:
 *  1. Every skills/<name>/SKILL.md has valid YAML frontmatter (name matches folder + non-empty description).
 *  2. Every rules/*.md file exists, starts with an H1 heading, and is listed in README.md.
 *  3. Every skill folder is linked in README.md.
 *  4. Zero leaked secrets, API keys, private emails, local Windows paths (C:\ / D:\ / E:\), or private IPs.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS_DIR = path.join(ROOT, 'skills');
const RULES_DIR = path.join(ROOT, 'rules');
const README_PATH = path.join(ROOT, 'README.md');

const SECRET_PATTERNS = [
  { label: 'API Key / Token', re: /(?:sk-|hf_|AIza|cfut_|ya29\.|ghp_|gho_|github_pat_|gsk_|nvapi-)[A-Za-z0-9._-]{16,}/ },
  { label: 'Private Key Block', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { label: 'JWT Token', re: /\beyJ[A-Za-z0-9_-]{12,}\.[A-Za-z0-9._-]+/ },
  { label: 'Personal Email', re: /[A-Za-z0-9._%+-]+@(?:gmail|yahoo|outlook|hotmail|icloud|proton)\.[A-Za-z]{2,}/i },
  { label: 'Local Windows Drive Path', re: /\b[CDEH]:\\[^\s`'")]+/ },
  { label: 'Private/Non-Example IPv4', re: /\b(?:192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}|10\.(?!0\.0\.0\/8)\d{1,3}\.\d{1,3}\.\d{1,3})\b/ },
];

const errors = [];
const readme = fs.readFileSync(README_PATH, 'utf8');

const skillDirs = fs.readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

for (const name of skillDirs) {
  const skillFile = path.join(SKILLS_DIR, name, 'SKILL.md');
  if (!fs.existsSync(skillFile)) {
    errors.push(`Missing SKILL.md in skills/${name}`);
    continue;
  }
  const text = fs.readFileSync(skillFile, 'utf8');
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) {
    errors.push(`Invalid or missing YAML frontmatter in skills/${name}/SKILL.md`);
  } else {
    const fmName = (fm[1].match(/^name:\s*(.+)$/m) || [])[1]?.trim().replace(/^["']|["']$/g, '');
    const fmDesc = (fm[1].match(/^description:\s*(.+)$/m) || [])[1]?.trim();
    if (fmName !== name) errors.push(`Frontmatter name "${fmName}" != folder "${name}"`);
    if (!fmDesc || fmDesc.length < 20) errors.push(`Description too short in skills/${name}/SKILL.md`);
  }
  if (!readme.includes(`skills/${name}/SKILL.md`)) {
    errors.push(`Skill "skills/${name}/SKILL.md" is not linked in README.md`);
  }
}

const ruleFiles = fs.readdirSync(RULES_DIR)
  .filter((f) => f.endsWith('.md'))
  .sort();

for (const rf of ruleFiles) {
  const full = path.join(RULES_DIR, rf);
  const text = fs.readFileSync(full, 'utf8');
  if (!text.trim().startsWith('# ')) {
    errors.push(`Rule rules/${rf} must start with an H1 heading`);
  }
  if (!readme.includes(`rules/${rf}`)) {
    errors.push(`Rule "rules/${rf}" is not linked in README.md`);
  }
}

function walkFiles(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.git' || ent.name === 'node_modules') continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkFiles(p, out);
    else if (/\.(md|mjs|cjs|js|py|json|txt)$/i.test(ent.name)) out.push(p);
  }
  return out;
}

for (const file of walkFiles(ROOT)) {
  if (path.resolve(file) === path.resolve(fileURLToPath(import.meta.url))) continue;
  const content = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file);
  for (const { label, re } of SECRET_PATTERNS) {
    const m = content.match(re);
    if (m) errors.push(`Security leak (${label}) in ${rel}: ${m[0].slice(0, 32)}`);
  }
}

if (errors.length) {
  console.error(`VERIFY_FAILED (${errors.length} issues):`);
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

console.log(`VERIFY_PASS · ${skillDirs.length} skills · ${ruleFiles.length} rules · 0 leaks · 0 broken links`);
