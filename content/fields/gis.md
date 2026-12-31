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

## Learn it, level by level

**1. Beginner.** GIS (geographic information systems) is software for anything with a place on Earth. A location is a **latitude** (north-south) and **longitude** (east-west). Maps store **points** (a shop), **lines** (a road) and **polygons** (a ward).

**2. Confident.** Distances on a sphere are not straight lines: use the **haversine** formula for short trips, a better ellipsoid model for precise work. **Projections** flatten the globe onto a map and always distort something. Layers of data are stacked and queried together.

**3. Advanced.** Advanced work: spatial indexes (R-trees, geohashes) for "what is near me" queries, routing on road networks, satellite images (raster data), and spatial databases such as PostGIS.

**4. Master's level.** Master's level: geostatistics, remote sensing with machine learning, and large-scale analysis for climate, agriculture and city planning.

## See it in code

```python
from math import radians, sin, cos, asin, sqrt

def haversine_km(a, b):
    lat1, lon1, lat2, lon2 = map(radians, (*a, *b))
    h = sin((lat2 - lat1) / 2) ** 2 + cos(lat1) * cos(lat2) * sin((lon2 - lon1) / 2) ** 2
    return 2 * 6371 * asin(sqrt(h))

cities = {"Bengaluru": (12.9716, 77.5946), "Mumbai": (19.0760, 72.8777),
          "Chennai": (13.0827, 80.2707), "Hyderabad": (17.3850, 78.4867)}
home = cities["Bengaluru"]
for name, place in sorted(cities.items(), key=lambda kv: haversine_km(home, kv[1]))[1:]:
    print(f"Bengaluru -> {name:9}: {haversine_km(home, place):5.0f} km in a straight line")
```

**What you should see:** Chennai is nearest (about 290 km), then Hyderabad and Mumbai. Road distances are longer: routing is the next step.

```text
Bengaluru -> Chennai  :   290 km in a straight line
Bengaluru -> Hyderabad:   500 km in a straight line
Bengaluru -> Mumbai   :   845 km in a straight line
```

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
