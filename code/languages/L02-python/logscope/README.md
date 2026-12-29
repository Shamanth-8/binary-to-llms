# logscope

A small command-line log analyser, the build-along for Language 2 (Python in depth).

```
logscope summary samples/*.log
logscope errors samples/app.log --component db
logscope summary samples/*.log --json
python -m logscope summary samples/app.log      # same thing without installing
```

Log line format: `YYYY-MM-DD HH:MM:SS LEVEL [component] message`.
