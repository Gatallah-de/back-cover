# Working rules

- After opening a PR, don't wait for GitHub's tests. Report straight away and stop. Check
  the result once, right before merging, and don't merge if anything is red.
- For changes to texts, links or names only: no local browser tests and no Lighthouse. A
  build and a check of the changed links are enough. GitHub runs the rest anyway.
- Before opening a PR, run the deslop skill once on the changes of the branch. Behaviour must
  stay the same. Keep comments that explain why something is done.
- Before merging, read the actual result of every GitHub check with 'gh pr checks'. Merge only
  if each one says pass. Red, cancelled, stuck or missing means: don't merge, tell me. Never rely
  on an exit code alone.
