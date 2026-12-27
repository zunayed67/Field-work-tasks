# Field Work Tasks

This repository contains multiple field work tasks organized into separate folders (`Task-1` through `Task-4`).

## Repository Structure

```text
Field-work-tasks/
├── README.md
├── Task-1/
├── Task-2/
├── Task-3/
└── Task-4/
```

---

## How to Clone Only a Specific Task

If you only need a single task (for example, **`Task-3`**) instead of downloading the entire repository, use Git's **sparse-checkout** feature:

### 1. Clone the repository without downloading all files
```bash
git clone --filter=blob:none --no-checkout <YOUR_REPO_URL>
cd Field-work-tasks
```

### 2. Enable sparse-checkout and select the task you want
Replace `Task-3` with whichever folder you need (`Task-1`, `Task-2`, `Task-3`, or `Task-4`):

```bash
git sparse-checkout init --cone
git sparse-checkout set Task-3
```

### 3. Checkout the files
```bash
git checkout main
```

Now only the `Task-3/` folder (plus top-level files like `README.md`) will be downloaded into your `Field-work-tasks` directory.

---

## Optional: Clone Multiple Specific Tasks

If you want more than one task (for example, `Task-1` and `Task-3`), list them separated by a space:

```bash
git sparse-checkout set Task-1 Task-3
```

---

## Clone the Entire Repository

If you want all tasks at once, run a standard clone:

```bash
git clone <YOUR_REPO_URL>
```

