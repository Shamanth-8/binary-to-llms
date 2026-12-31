---
name: "Bioinformatics"
floor: frontier
languages: [python, r, bash, perl]
books: [C3, T5]
order: 70
---

Reading the code of life with computer code.

## What it is

DNA is a very long text written with four letters. Bioinformatics compares those texts to find causes of disease, follow viruses and understand evolution. The files are huge, so good algorithms matter.

> **Real-life example:** During an outbreak, scientists compare virus samples to see how it is changing and spreading.

## The main ideas

- **Sequence:** a string of letters
- **Alignment:** lining up two texts to compare
- **Genome:** the complete text
- **Variant:** a difference in spelling
- **Protein folding:** how a chain takes its shape

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Count letters in a gene
2. Compare two sequences
3. Use public data
4. Learn some biology
5. Rebuild a published result

**Build this first:** Find where two versions of a gene differ.

### Level 2: Confident

- Read sequence files
- Align two sequences
- Use public databases

### Level 3: Advanced

- Statistics for thousands of genes
- Reproducible pipelines
- Genome assembly

### Level 4: Master's level

- Probabilistic models of evolution
- Protein structure prediction
- Single-cell data

**A master's-size project:** Re-run the analysis of a published data set and check whether its main finding holds.

## Learn it, level by level

**1. Beginner.** Bioinformatics reads the code of life with computer code. DNA is a long string of four letters (A, C, G, T); genes in it are copied into RNA and translated into proteins.

**2. Confident.** Learn string algorithms on DNA: counting bases, GC content, reverse complements, finding patterns. Then **sequence alignment**, which compares DNA or proteins to find similarity and evolution, and tools such as BLAST and Biopython.

**3. Advanced.** Advanced work: genome assembly from short reads, variant calling, gene expression analysis, phylogenetic trees, and protein structure prediction.

**4. Master's level.** Master's level: statistical genomics, single-cell analysis, and deep learning for biology (protein models, drug discovery).

## See it in code

```python
dna = "ATGGCGTACGCTTAGGCGCATATGCGCTAA"

gc = (dna.count("G") + dna.count("C")) / len(dna)
complement = {"A": "T", "T": "A", "G": "C", "C": "G"}
reverse_complement = "".join(complement[b] for b in reversed(dna))
codons = {"ATG": "M", "GCG": "A", "TAC": "Y", "GCT": "A", "CAT": "H", "TAA": "*", "TAG": "*"}

print(f"length {len(dna)}, GC content {gc:.0%}")
print("reverse complement:", reverse_complement)
protein = ""
for i in range(0, len(dna) - 2, 3):
    aa = codons.get(dna[i:i + 3], "?")
    if aa == "*":
        break
    protein += aa
print("protein (until the first stop codon):", protein)
```

**What you should see:** GC content, the opposite DNA strand, and the start of a protein read three letters at a time until a stop codon. Real tools use the full 64-codon table.

```text
length 30, GC content 53%
reverse complement: TTAGCGCATATGCGCCTAAGCGTACGCCAT
protein (until the first stop codon): MAYA
```

## Tools you will meet

- Biopython
- Bioconductor
- BLAST
- Galaxy

## Where it can lead

- Bioinformatician
- Computational biologist
- Genomics data scientist

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [A general method applicable to the search for similarities in the amino acid sequence of two proteins](https://doi.org/10.1016/0022-2836(70)90057-4) (Needleman and others, 1970). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Basic local alignment search tool](https://doi.org/10.1016/s0022-2836(05)80360-2) (Altschul and others, 1990). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Highly accurate protein structure prediction with AlphaFold](https://doi.org/10.1038/s41586-021-03819-2) (Jumper and others, 2021). Paper. Read it with a question in mind: what has changed since it was published?
4. *Biological Sequence Analysis* (Durbin, Eddy, Krogh and Mitchison, first published 1998). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
