---
name: "Maps and geographic data"
floor: data
languages: [python, sql, javascript, r]
books: [T5]
order: 34
---

Everything that has a place on the Earth.

## What it is

GIS means geographic information systems. They store places as points, lines and areas, then answer questions such as what is near here or what is inside this area. The Earth is round and maps are flat, so choosing a projection matters.

> **Real-life example:** A delivery app picks the closest driver and draws the route on a map.

## The main ideas

- **Latitude and longitude:** a place as two numbers
- **Projection:** a round Earth on flat paper
- **Layer:** roads, rivers and shops on top of each other
- **Spatial index:** finding nearby things quickly

## Your path, from zero to master's level

Take one level at a time. Move up when you can do everything in a level without looking it up.

### Level 1: Beginner

1. Put markers on a web map
2. Open city data in QGIS
3. Ask distance questions in PostGIS
4. Make a themed map

**Build this first:** A map of every park within walking distance of your home.

### Level 2: Confident

- Choose a projection
- Join data by place
- Make a clear themed map

### Level 3: Advanced

- Spatial statistics
- Routing
- Satellite images

### Level 4: Master's level

- Spatial machine learning
- Spatial indexes
- Privacy of location data

**A master's-size project:** Test how much a neighbourhood analysis changes when you redraw the boundaries.

## Tools you will meet

- QGIS
- PostGIS
- Leaflet
- OpenStreetMap

## Where it can lead

- GIS analyst
- Map developer
- Remote sensing specialist

## Go deeper (MTech / PhD level)

Follow this list in order. For each paper, use the three passes in [How to read a research paper](../guides/how-to-read-a-paper.md).

1. [R-trees: a dynamic index structure for spatial searching](https://doi.org/10.1145/602259.602266) (Guttman, 1984). Paper. Start here. Read the first page and the conclusion, then write in three sentences what problem it solves.
2. [A Computer Movie Simulating Urban Growth in the Detroit Region](https://doi.org/10.2307/143141) (Tobler, 1970). Paper. Read it twice. Then redo its main example, on paper or in code, and note where your result differs.
3. *Geographic Information Science and Systems* (Longley, Goodchild, Maguire and Rhind, first published 2015). Book. Take one chapter a week, do its exercises and use the newest edition you can find.

When you finish, start the master's-size project above. [From zero to master's level](../guides/from-zero-to-masters.md) shows how to plan it, week by week.
