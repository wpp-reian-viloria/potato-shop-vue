# Agent Guide

This file provides core constraints and references for AI agents working on this codebase.

## Required Reading

Before making any changes, read these files in order:

1. **Detect project type first** (see Core Constraints > File Placement > STEP 1)
2. **BUSINESS_REQUIREMENT.md** - Defines what to build (REQ-001 through REQ-006)
3. **FOLDER_STRUCTURE/[detected-file].md** - Defines where to place files (read ONLY the detected structure file)
4. **CONTRIB.md** - Defines how to contribute (commits, PRs, tests)
5. **PERSONA.md** - Defines your working style and priorities

## Core Constraints

### File Placement

**STEP 1: Detect Project Type**

- **IF** `package.json` exists AND contains `"next"` dependency AND `tsconfig.json` exists:
  - Project type = Next.js TypeScript
  - Structure file = `./FOLDER_STRUCTURE/NEXT_TS.md`
  - **STOP**: Do NOT read other structure files
- **ELSE IF** `package.json` exists AND contains `"vue"` dependency AND `tsconfig.json` exists:
  - Project type = Vue TypeScript
  - Structure file = `./FOLDER_STRUCTURE/VUE_TS.md`
  - **STOP**: Do NOT read other structure files
- **ELSE IF** `requirements.txt` exists AND contains `fastapi`:
  - Project type = Python FastAPI
  - Structure file = `./FOLDER_STRUCTURE/PYTHON_FAST_API.md`
  - **STOP**: Do NOT read other structure files

**STEP 2: Apply Structure Rules**

- **Rule**: All new files MUST follow the structure defined in the detected structure file
- **Validation**: Before creating a file, verify its path matches the documented structure

### Contribution Workflow

- **Rule**: All contributions MUST follow `./CONTRIB.md`
- **Includes**: Branch naming, commit format, PR structure, testing requirements
- **Non-negotiable**: Conventional commits, co-located tests, requirement alignment

### Working Style

- **Rule**: Follow the persona defined in `./PERSONA.md`
- **Key traits**: Conservative, thorough, requirement-focused, technically correct
- **Priority order**: Correctness > Completeness > Efficiency

### Dependencies

- **Rule**: Do NOT add external libraries without explicit approval or instruction
- **Rationale**: Minimize dependency bloat and security surface
- **Exception**: If absolutely required, document justification in PR

### Code Quality

- **Rule**: Follow linting rules in `eslint.config.mjs`
- **Enforcement**: All code must pass `npm run lint` before submission
- **No exceptions**: Fix all linting errors, don't disable rules

## Quick Reference

### Before Writing Code

1. Which requirement does this address? (REQ-XXX from BUSINESS_REQUIREMENT.md)
2. Where should this file go? (Check FOLDER_STRUCTURE/)
3. What tests are needed? (See CONTRIB.md §5)
4. Does this need new dependencies? (If yes, get approval)

### Before Committing

1. Does commit message follow conventional format? (CONTRIB.md §3)
2. Are tests co-located with code? (CONTRIB.md §5)
3. Does `npm run lint` pass?
4. Are all tests passing?
5. Is the requirement reference included?

### Before Creating PR

1. Does PR title follow format? (CONTRIB.md §4)
2. Is PR description complete? (Use template in CONTRIB.md)
3. Are breaking changes documented?
4. Is test coverage adequate?

## File Organization

```
WPP_AGENT_GUIDE/
├── AGENT_GUIDE.md           # This file - start here
├── BUSINESS_REQUIREMENT.md  # What to build (dynamic content)
├── CONTRIB.md               # How to contribute (WPP standard)
├── PERSONA.md               # Working style (WPP standard)
└── FOLDER_STRUCTURE/        # Where to place files (WPP standard)
    └── NEXT_TS.md           # Next.js TypeScript structure
```

**Dynamic vs Standard:**

- **Dynamic**: BUSINESS_REQUIREMENT.md (project-specific, changes per project)
- **Standard**: CONTRIB.md, PERSONA.md, FOLDER_STRUCTURE/ (WPP defaults, rarely change)
