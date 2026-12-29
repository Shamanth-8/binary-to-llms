---
name: "Terraform (HCL)"
year: 2014
by: "Mitchell Hashimoto and HashiCorp"
shelf: "Chips, graphics and special jobs"
typing: "declarative"
runs: "applied by a tool"
files: ".tf"
books: [T9]
order: 67
---

Describe your cloud servers in a file and let a tool build them.

## What it is

Instead of clicking through a cloud website, you write down what should exist. Terraform compares that with what is there and makes only the needed changes. OpenTofu is a community version that uses the same language.

> **Real-life example:** A company can rebuild its whole online setup in another region from a folder of these files.

## A first taste

```text
variable "name" {
  type    = string
  default = "my-library-books"
}

resource "aws_s3_bucket" "books" {
  bucket = var.name
  tags   = { project = "library" }
}
```

To run it:

```bash
terraform init && terraform plan
```

## Good at

- Repeatable cloud setups
- Changes reviewed like code
- Works with many cloud providers

## Watch out for

- The saved state file needs care
- A careless change can delete real servers

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Describe one small resource
2. Read the plan
3. Apply it
4. Destroy it again

**Build this first:** Create one storage bucket, then remove it.

### Level 2: Confident

- Variables and outputs
- Remote state
- Reuse modules

### Level 3: Advanced

- Test infrastructure
- Policies
- Split a large setup

### Level 4: Master's level

- Research on infrastructure as code
- Drift
- Checking configurations

**A master's-size project:** Collect public Terraform files and measure how common three security mistakes are.

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A systematic mapping study of infrastructure as code research](https://doi.org/10.1016/j.infsof.2018.12.004) (Rahman and others, 2019). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Terraform documentation](https://developer.hashicorp.com/terraform/docs) (HashiCorp). Official or free guide. Read its contents page first, then keep it open while you work.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
