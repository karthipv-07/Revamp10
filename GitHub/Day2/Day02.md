# Day 2 - Advanced Git & GitHub Management

## 1. Git Reset

Git Reset moves the current branch pointer to a previous commit.

### Soft Reset
Preserves changes in the staging area.

Example:
git reset --soft HEAD~1

### Hard Reset
Removes the latest commit and discards associated tracked file changes.

Example:
git reset --hard HEAD~1

Note: Hard reset can cause data loss.

## 2. Git Revert

Git Revert creates a new commit that reverses changes introduced by an earlier commit.

Example:
git log --oneline
git revert <commit-id>

It preserves existing commit history and is safer for shared branches.

## 3. Difference Between Reset and Revert

| Git Reset | Git Revert |
|---|---|
| Moves branch pointer backward | Creates a new reversing commit |
| Rewrites commit history | Preserves commit history |
| Suitable for local commits | Suitable for shared commits |
| Can discard changes | Preserves previous commits |

## 4. Squash Commit

Squashing combines multiple commits into a single commit.

Example:
git rebase -i HEAD~3

In the interactive editor, keep the first commit as pick and change subsequent commits to squash.

Benefits:
- Keeps commit history clean.
- Combines related changes.
- Makes pull requests easier to review.

Note: Squashing rewrites history. Avoid doing it on shared commits without team agreement.

## 5. Useful Git Commands

| Command | Purpose |
|---|---|
| git status | Check working tree status |
| git log --oneline | View commit history |
| git reset --soft HEAD~1 | Undo commit and keep changes staged |
| git reset --hard HEAD~1 | Undo commit and discard tracked changes |
| git revert <commit-id> | Reverse a commit safely |
| git rebase -i HEAD~3 | Squash or modify recent commits |
| git add <file> | Stage changes |
| git commit -m "message" | Create a commit |
| git push | Push changes to remote |

## Conclusion

Git Reset, Revert, and Squash are useful for managing commit history, correcting mistakes, and maintaining a clean and understandable Git workflow.
