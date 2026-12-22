# Google Map Style Explorer

An experimental editor for Google Maps tile styles. Start with a preset, adjust individual rules, or paste an `apistyle` string. Drag the **Compare** handle to see the original map and your style at the same location.

[Live editor](https://emresarac.com.tr/google-maps-tile-apistyle-editor/) · [Experiment results](docs/apistyle-olcumler.csv) · [Research notes in Turkish](docs/apistyle-tr.md)

The editor uses the undocumented `apistyle` format at `mt0.google.com/vt/`. Results depend on the layer, zoom level, location and current map data. Use this project for exploration. Google documents the supported JSON-based styling interface in its [Map Tiles API style reference](https://developers.google.com/maps/documentation/tile/style-reference).

## Run locally

Serve the repository root over HTTP so the browser can load the JavaScript modules.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). The editor loads Leaflet and map images over the network. There is no build step. The optional unit tests run with `node --test` on Node.js 24.

## Start with The Witcher

Choose **The Witcher** to keep your current location, or **Explore Prague** to see the Old Town and the river at zoom 16. Zoom in for individual buildings and out for highway and terrain detail. Select a color swatch to open its rule in the editor.

| Swatch | Feature and element | Color | What to look for |
|---|---|---|---|
| Roofs | `1297` · geometry fill | `#a74630` | Terracotta building footprints with separate dark edges |
| Ground | `1298` · geometry | `#d2b58a` | Sand-colored spaces between buildings |
| Parks | `40` · geometry | `#586b43` | Darker gardens against the natural land cover |
| Roads | `50` · geometry fill | `#f5d69b` | Main streets that stand out from the smaller lanes |
| Water | `6` · geometry | `#386568` | A deep blue-green river with a darker shoreline |

The [preset source](assets/js/data/presets.js) groups the rules by purpose. The broad landscape and road rules come first, followed by more specific selections. The last rules bring back settlement names with light outlines.

## Work with a style

- **Presets** offers six starting points. A preset replaces the current rules and selects its base layer.
- **Editor** lists active rules. Choose a rule to edit or remove it. Choose a new feature and element to add another rule. Use **View experiment** to inspect the corresponding sample.
- **ID Lab** isolates a single feature in magenta. Try a numeric ID, give a custom ID a name, or jump to a recorded sample. Return to another tab to restore your previous map. **Edit this feature** takes the selected ID into the editor without adding the test color.
- **Code** accepts raw or URL-encoded style strings. Choose **Apply Style** or switch tabs to apply the text. **Generated URL** follows the center tile as you pan and zoom.
- **Reset** restores an unstyled Standard map.

## Tile Experiments

Open **Guide → Tile Experiments** to compare live tiles with the original measurements. The [standalone reference](docs/tile-experiments.html) also works when opened directly from a local checkout. Use its experiment menu to switch between feature IDs, elements, styling properties and base layers.

The [feature catalog](assets/js/data/features.js) separates 36 IDs with observed effects from four unresolved candidates. A zero difference can mean the target was absent at that zoom. For example, ID `1057` changed station labels in Tokyo and New York but left the Karaköy sample unchanged. ID `1314` changed the Standard map in the Alps but had no visible effect on the Terrain layer there.

The [CSV](docs/apistyle-olcumler.csv) includes both tile URLs, coordinates, pixel differences and hashes for 117 unique style requests and four repeat checks. No map images are stored in the repository.

## Rule reference

Separate rules with commas and properties within a rule with `|`. This example hides labels, colors buildings and sets the ground between them independently.

```text
s.t:0|s.e:l|p.v:off,s.t:1297|s.e:g.f|p.c:#a74630,s.t:1298|s.e:g|p.c:#d2b58a
```

### Features · `s.t`

| Group | IDs |
|---|---|
| General | `0` all, `6` water |
| Landscape | `5` landscape, `81` built environment, `1297` buildings, `1298` urban ground, `82` natural landscape, `1313` land cover, `1314` terrain shading |
| Roads | `3` all, `49` highway, `785` controlled access, `50` arterial, `51` local |
| Places | `2` all points of interest, `33` business, `34` government, `35` education, `36` medical, `37` attractions, `38` worship, `39` sports, `40` parks |
| Boundaries and names | `1` administrative, `17` country, `18` state or province, `19` city or town, `20` neighborhood, `21` parcel |
| Transit | `4` all, `65` lines, `66` stations, `1057` rail, `1058` bus, `1059` airport, `1060` ferry |
| Experimental | `83`, `84`, `1061`, `1062` |

### Elements · `s.e`

| Target | Values |
|---|---|
| All | `a` or omitted |
| Geometry | `g` whole, `g.f` fill, `g.s` stroke |
| Labels | `l` whole, `l.i` icon, `l.t` text, `l.t.f` text fill, `l.t.s` text stroke |

### Styling properties

| Key | Meaning | Example |
|---|---|---|
| `p.c` | Color in RGB or alpha-first ARGB | `#386568` or `#80386568` |
| `p.v` | Visibility | `on`, `off`, `simplified` |
| `p.w` | Line weight | `1.5` |
| `p.s` | Saturation | `-40` |
| `p.l` | Lightness | `15` |
| `p.h` | Hue | `#ff0000` |
| `p.g` | Gamma | `2` |
| `p.il` | Invert lightness | `true` or `false` |

### Base layers · `lyrs`

Choose Standard (`m`), Terrain (`p`), Roadmap (`r`), Satellite (`s`), Hybrid (`y`) or Road overlay (`h`). The road-color experiment changed the Hybrid overlay and left pure Satellite imagery unchanged.
