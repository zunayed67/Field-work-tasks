# Field Work Tasks

This repository contains four separate field work tasks, organized into individual folders. You can download the entire repository or clone only a specific task using Git's **Sparse Checkout** feature.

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

## Clone Only a Specific Task

If you need only one task (for example, `Task-3`), you don't need to download the entire repository. Follow these steps.

### Step 1: Clone the repository without checking out all files

```bash
git clone --filter=blob:none --no-checkout https://github.com/zunayed67/Field-work-tasks.git
```

Replace https://github.com/zunayed67/Field-work-tasks.git with the actual GitHub repository URL.

### Step 2: Navigate into the repository

```bash
cd Field-work-tasks
```

### Step 3: Enable Git Sparse Checkout

```bash
git sparse-checkout init --cone
```

### Step 4: Select the task you want

Choose **only the folder you need**.

For example, if you want Task-3:

```bash
git sparse-checkout set Task-3
```

You can replace `Task-3` with any of the following:

| Task | Command |
|---|---|
| Task-1 | `git sparse-checkout set Task-1` |
| Task-2 | `git sparse-checkout set Task-2` |
| Task-3 | `git sparse-checkout set Task-3` |
| Task-4 | `git sparse-checkout set Task-4` |

### Step 5: Checkout the files

```bash
git checkout main
```

That's it! You will now have only your selected task folder (along with the root-level README) in your local repository.

---

## Clone Multiple Specific Tasks (Optional)

If you need more than one task, you can select multiple folders.

For example, to clone Task-1 and Task-3:

```bash
git sparse-checkout set Task-1 Task-3
```

You can select any combination of tasks.

---

## Clone the Entire Repository

If you want to download all four tasks, simply run:

```bash
git clone <YOUR_REPO_URL>
```

---

## Important Notes

- You do not need to download the entire repository to work on a single task.
- Use Git Sparse Checkout to download only the folders you need.
- Replace `<YOUR_REPO_URL>` with the actual repository URL.
- Replace `main` with your repository's default branch name if it is different.
- You can change your selected folders later using `git sparse-checkout set`.

**Happy Coding!**
