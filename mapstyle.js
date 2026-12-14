// Stile della mappa: grigio minimal, strade bianche.
// Il centro di Roma è incorporato (basemap.js), quindi la mappa si vede anche
// dove internet esterno è bloccato (es. anteprima sul telefono).
// Online si aggiungono le tile di OpenFreeMap per il resto del mondo e i nomi delle vie.
window.MAP_COLORS = { land:"#e4e4e2", water:"#c4c4c2", park:"#d6d8d2", plaza:"#efefed", road:"#ffffff", rail:"#cfcfcd", label:"#8a8a88" };
window.makeMapStyle = function () {
  const C = MAP_COLORS, online = /^https?:$/.test(location.protocol) && !/claude|anthropic/.test(location.hostname);
  const w = (a, b) => ["interpolate", ["exponential", 1.6], ["zoom"], 12, a, 17, b];
  const style = { version: 8, sources: {}, layers: [{ id: "bg", type: "background", paint: { "background-color": C.land } }] };
  if (online) {
    style.glyphs = "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf";
    style.sources.omt = { type: "vector", url: "https://tiles.openfreemap.org/planet" };
    style.layers.push(
      { id: "o-water", type: "fill", source: "omt", "source-layer": "water", paint: { "fill-color": C.water } },
      { id: "o-park", type: "fill", source: "omt", "source-layer": "park", paint: { "fill-color": C.park } },
      { id: "o-road", type: "line", source: "omt", "source-layer": "transportation",
        filter: ["in", ["get", "class"], ["literal", ["motorway", "trunk", "primary", "secondary", "tertiary", "minor", "pedestrian"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": C.road, "line-width": ["interpolate", ["exponential", 1.6], ["zoom"],
          12, ["match", ["get", "class"], ["motorway", "trunk", "primary", "secondary"], 2, "tertiary", 1.5, .6],
          17, ["match", ["get", "class"], ["motorway", "trunk", "primary", "secondary"], 16, "tertiary", 12, 8]] } });
  }
  if (window.BASEMAP) {
    style.sources.base = { type: "geojson", data: BASEMAP, buffer: 32, tolerance: 0.3 };
    const L = (id, k, type, paint, layout) => style.layers.push({ id, type, source: "base", filter: ["==", ["get", "k"], k], paint, layout: layout || {} });
    const cap = { "line-cap": "round", "line-join": "round" };
    L("b-park", "g", "fill", { "fill-color": C.park });
    L("b-plaza", "q", "fill", { "fill-color": C.plaza });
    L("b-water", "w", "fill", { "fill-color": C.water });
    L("b-rail", "t", "line", { "line-color": C.rail, "line-width": w(.8, 3) });
    L("b-ped", "p", "line", { "line-color": C.road, "line-width": w(.4, 5) }, cap);
    L("b-res", "r", "line", { "line-color": C.road, "line-width": w(.6, 8) }, cap);
    L("b-sec", "s", "line", { "line-color": C.road, "line-width": w(1.5, 12) }, cap);
    L("b-main", "m", "line", { "line-color": C.road, "line-width": w(2.2, 16) }, cap);
  }
  if (online) style.layers.push({ id: "o-names", type: "symbol", source: "omt", "source-layer": "transportation_name", minzoom: 15,
    layout: { "symbol-placement": "line", "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"], "text-size": 11 },
    paint: { "text-color": C.label, "text-halo-color": C.road, "text-halo-width": 1.2 } });
  return style;
};
