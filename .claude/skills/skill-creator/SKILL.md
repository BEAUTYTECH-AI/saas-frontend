---
name: skill-creator
description: Create new skills, modify and improve existing skills, and measure skill performance. Use when users want to create a skill from scratch, edit, or optimize an existing skill, run evals to test a skill, or optimize a skill's description for better triggering accuracy.
---

# Skill Creator

A skill for creating new skills and iteratively improving them.

## Process

1. Understand what the skill should do and when it should trigger
2. Write a draft SKILL.md with name, description and instructions
3. Test with sample prompts and evaluate results
4. Iterate based on feedback until satisfied

## SKILL.md Structure

Every skill needs:
- **name**: Short identifier (becomes the /slash-command)
- **description**: When to trigger and what it does. Be specific and slightly "pushy" so Claude uses it when relevant.
- **body**: Step-by-step instructions Claude follows

## Skill folder structure

skill-name/
├── SKILL.md          (required)
├── scripts/          (optional - executable code)
├── references/       (optional - documentation)
└── assets/           (optional - templates, fonts)

## For BeautyChat custom skills

When creating project-specific skills, capture:
- The exact workflow the team repeats often
- Patterns specific to the project (Supabase schema, Meta webhook format, etc.)
- Clear examples of inputs and expected outputs

Keep SKILL.md under 500 lines. Reference external files for large documentation.