---
name: "Data analysis and BI"
floor: data
languages: [sql, python, r, visual-basic]
books: [T5]
order: 30
---

Turning rows of numbers into a decision.

## What it is

An analyst starts with a question, finds the right data, cleans it and shows the answer clearly. BI, or business intelligence, means the dashboards that a company checks each day. Clear thinking matters more than fancy tools.

> **Real-life example:** A cafe owner sees that rainy days sell more soup, and orders more when rain is forecast.

## The main ideas

- **Question first:** know what you want to learn
- **Cleaning:** fixing gaps and duplicates
- **Average and median:** two ideas of typical
- **Chart choice:** a shape that fits the message
- **Dashboard:** key numbers on one page

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Spreadsheets
2. SQL
3. Charts
4. One dashboard tool
5. Tell the story of one data set

**Build this first:** Study your own spending for three months and find one thing to change.

### Level 2: Confident

- Join and group data in SQL
- Choose the right chart
- Explain a result in three sentences

### Level 3: Advanced

- Confidence intervals and tests
- Cohorts and funnels
- Automate a report

### Level 4: Master's level

- Causal questions with data you did not control
- Visualisation research
- Decision making under uncertainty

**A master's-size project:** Reproduce the analysis behind a published chart from its raw data and report what changed.

## Learn it, level by level

**1. Beginner.** Start with a clear question, then find the data that answers it. Most time goes into **cleaning**: missing values, duplicates, wrong types, odd spellings. Summaries such as **average**, **median** and **count** come next, then a chart.

**2. Confident.** Learn SQL well: filter, group, join. Choose the **median** when a few huge values would pull the average. Pick the chart for the message: lines for change over time, bars for comparing groups. A **dashboard** shows the few numbers people check every day.

**3. Advanced.** Advanced analysts design **metrics** that cannot be gamed, run **A/B tests** with enough samples, use cohorts and funnels, and know that correlation is not causation. They automate reports so numbers are fresh and consistent.

**4. Master's level.** Master's level brings causal inference (difference-in-differences, instrumental variables), experiment design at scale, and the statistics behind forecasting.

## See it in code

```python
from statistics import mean, median
from collections import defaultdict

sales = [("Mon", 1200), ("Tue", 1350), ("Wed", 1100), ("Thu", 1280),
         ("Fri", 1500), ("Sat", 2600), ("Sun", 2400), ("Mon", 1250),
         ("Tue", 1300), ("Wed", 25000)]   # a bulk order, or a typo?

amounts = [a for _, a in sales]
print(f"average Rs {mean(amounts):,.0f} vs median Rs {median(amounts):,.0f}")

by_day = defaultdict(list)
for day, amt in sales:
    if amt < 10_000:                      # set the outlier aside and check it separately
        by_day[day].append(amt)
for day in ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]:
    print(f"{day}: Rs {mean(by_day[day]):>6,.0f}  {'#' * int(mean(by_day[day]) // 200)}")
```

**What you should see:** One Rs 25,000 order pulls the average far above the median. With it set aside, a text bar chart shows weekends selling about twice as much as weekdays.

```text
average Rs 3,898 vs median Rs 1,325
Mon: Rs  1,225  ######
Tue: Rs  1,325  ######
Wed: Rs  1,100  #####
Thu: Rs  1,280  ######
Fri: Rs  1,500  #######
Sat: Rs  2,600  #############
Sun: Rs  2,400  ############
```

## Tools you will meet

- Excel or Google Sheets
- SQL
- Power BI or Tableau
- pandas

## Where it can lead

- Data analyst
- BI developer
- Business analyst

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [Graphs in Statistical Analysis](https://doi.org/10.1080/00031305.1973.10478966) (Anscombe, 1973). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods](https://doi.org/10.1080/01621459.1984.10478080) (Cleveland and others, 1984). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. [Tidy Data](https://doi.org/10.18637/jss.v059.i10) (Wickham, 2014). Paper. Read it with a question in mind: what has changed since it was published?
4. *The Visual Display of Quantitative Information* (Tufte, first published 1983). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
