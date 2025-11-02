This file defines the workflow and style of contributions. As an agent, you should use this to determine how to format commit messages, name branches, and structure Pull Requests.

The current content of this document represents an AI-assisted initial draft, generated as part of our Rapid Experimentation workflow to quickly bootstrap repository context. While accurate, this content is currently pending human review and validation and should be treated as a preliminary requirement set. A finalized version will be committed following an internal review cycle.

# Agent Development Workflow

## 1. Pre-Implementation Checklist

Before making any code changes, you must:

- **Verify alignment with BUSINESS_REQUIREMENT.md**: Ensure the requested feature or fix aligns with documented requirements (REQ-001 through REQ-006)
- **Check existing codebase**: Read relevant files to understand current patterns, naming conventions, and architecture
- **Identify dependencies**: Determine which files, APIs, or components will be affected
- **Plan test coverage**: Identify what unit tests, integration tests, and edge cases need coverage

## 2. Branch Naming Convention

Use descriptive branch names following this pattern:

```
<type>/<ticket-id>-<short-description>
```

**Types:**

- `feature/` - New functionality (e.g., `feature/REQ-003-location-filter`)
- `fix/` - Bug fixes (e.g., `fix/order-confirmation-display`)
- `refactor/` - Code refactoring without behavior change
- `test/` - Adding or updating tests
- `docs/` - Documentation updates
- `chore/` - Maintenance tasks (dependencies, config)

**Examples:**

- `feature/REQ-001-restaurant-list`
- `fix/rating-submission-error`
- `refactor/api-error-handling`
- `test/dishes-endpoint-coverage`

## 3. Commit Message Format

Follow the Conventional Commits specification strictly:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Commit Types

- **feat**: New feature implementation
- **fix**: Bug fix
- **refactor**: Code refactoring
- **test**: Adding or modifying tests
- **docs**: Documentation changes
- **style**: Code style changes (formatting, no logic change)
- **perf**: Performance improvements
- **chore**: Maintenance tasks

### Commit Structure Rules

1. **Subject line** (required):

   - Use imperative mood ("add" not "added" or "adds")
   - No period at the end
   - Maximum 72 characters
   - Lowercase after the colon

2. **Scope** (optional but recommended):

   - Component, file, or feature area affected
   - Examples: `api`, `dishes`, `filters`, `ui`, `rating`

3. **Body** (optional):

   - Explain WHAT and WHY, not HOW
   - Wrap at 72 characters
   - Separate from subject with blank line

4. **Footer** (optional):
   - Reference issues or requirements
   - Breaking changes (prefix with `BREAKING CHANGE:`)

### Commit Examples

**Good commits:**

```
feat(api): add restaurant filtering by location

Implements REQ-003 location-based filtering. Adds query parameter
support for filtering restaurants by city and address.

Refs: REQ-003
```

```
fix(rating): prevent duplicate rating submissions

Users could submit multiple ratings for the same order. Added
validation to check for existing ratings before allowing submission.

Fixes: #42
```

```
test(dishes): add integration tests for dishes endpoint

Covers GET /api/dishes with various filter combinations including
edge cases for empty results and invalid parameters.
```

**Bad commits (avoid these):**

```
feat: updates          # Too vague
Fixed bug              # Not conventional format
feat(api) add stuff    # Missing colon, vague description
FEAT: Add Feature      # Wrong case
feat: added new api.   # Past tense, has period
```

## 4. Pull Request Structure

When creating PRs, use this template:

### PR Title Format

```
<type>(<scope>): <description>
```

Same format as commit messages.

### PR Description Template

```markdown
## Summary

Brief description of what this PR accomplishes.

## Requirements Addressed

- REQ-XXX: Description
- US-XXX: User story reference

## Changes Made

- Bullet point list of key changes
- Be specific about files and functionality

## Testing

- [ ] Unit tests added/updated
- [ ] Integration tests added/updated
- [ ] Manual testing completed
- [ ] Edge cases covered

### Test Coverage

- List specific test files added
- Describe test scenarios covered

## Verification Steps

1. Step-by-step instructions to verify the changes
2. Include expected outcomes
3. Note any setup requirements

## Breaking Changes

List any breaking changes or "None"

## Additional Notes

Any relevant context, decisions, or considerations
```

## 5. Testing Requirements

### Test File Organization

**Rule**: Test files must be co-located with the code they test.

```
/src/app/api/dishes/route.ts       # Implementation
/src/app/api/dishes/route.test.ts  # Tests
```

### Test Coverage Requirements

All code changes must include:

1. **Unit Tests**

   - Test individual functions and methods in isolation
   - Mock external dependencies
   - Cover happy path and error cases
   - Aim for 80%+ code coverage

2. **Integration Tests**

   - Test API endpoints end-to-end
   - Verify request/response contracts
   - Test authentication and authorization
   - Validate error responses

3. **Edge Cases**
   - Empty inputs
   - Invalid data types
   - Boundary conditions
   - Concurrent operations
   - Network failures

### Test Naming Convention

```typescript
describe("ComponentName or FunctionName", () => {
  describe("methodName", () => {
    it("should [expected behavior] when [condition]", () => {
      // Test implementation
    });
  });
});
```

**Examples:**

```typescript
describe("GET /api/dishes", () => {
  it("should return all dishes when no filters applied", () => {});
  it("should return filtered dishes when location specified", () => {});
  it("should return 400 when invalid filter parameter provided", () => {});
  it("should return empty array when no dishes match filters", () => {});
});
```

### Testing Frameworks

- **Next.js API Routes**: Use Jest with node-mocks-http or Next.js testing utilities
- **React Components**: Use React Testing Library
- **E2E Tests**: Use Playwright or Cypress (if applicable)

### Test Quality Standards

- Tests must be deterministic (no flaky tests)
- Tests must be independent (no shared state)
- Tests must be fast (unit tests < 100ms each)
- Tests must have clear assertions
- Mock external services and APIs

## 6. Code Quality Standards

### Before Submitting

- [ ] Code follows existing patterns and conventions
- [ ] No console.log or debug statements left in code
- [ ] Error handling is comprehensive
- [ ] TypeScript types are properly defined (no `any` unless justified)
- [ ] Code is formatted (run `npm run format` if available)
- [ ] Linting passes (run `npm run lint`)
- [ ] All tests pass locally
- [ ] No commented-out code blocks
- [ ] Meaningful variable and function names

### Code Review Readiness

Your PR will be rejected if:

- Tests are missing or inadequate
- Code doesn't align with BUSINESS_REQUIREMENT.md
- Breaking changes are not documented
- TypeScript errors exist
- Linting errors exist
- Test coverage decreases significantly

## 7. Alignment with Business Requirements

Every code change must map to a requirement in BUSINESS_REQUIREMENT.md:

- **REQ-001**: Restaurant list display
- **REQ-002**: Restaurant information display
- **REQ-003**: Search and filter capabilities
- **REQ-004**: Restaurant details view
- **REQ-005**: Order confirmation
- **REQ-006**: Restaurant rating

If your change doesn't align with an existing requirement, verify with the project owner before proceeding.

## 8. Agent-Specific Guidelines

As an AI agent contributing to this codebase:

1. **Always read before writing**: Use grep and read tools to understand existing patterns
2. **Verify file paths**: Ensure all imports and file references are correct
3. **Follow TypeScript strictly**: Don't use `any` type without justification
4. **Test your changes**: Write tests that actually validate the behavior
5. **Be explicit**: Don't assume context; reference specific requirements
6. **Ask when uncertain**: If requirements are ambiguous, seek clarification
7. **Maintain consistency**: Match existing code style, naming, and structure
8. **Document decisions**: Add comments for non-obvious implementation choices

## 9. Common Pitfalls to Avoid

- ❌ Creating tests that don't actually test the code
- ❌ Hardcoding values that should be configurable
- ❌ Ignoring error handling
- ❌ Breaking existing functionality
- ❌ Adding dependencies without justification
- ❌ Incomplete TypeScript types
- ❌ Tests that depend on external services without mocking
- ❌ Committing commented-out code
- ❌ Vague commit messages
- ❌ PRs that mix multiple unrelated changes
