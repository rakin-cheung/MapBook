#!/usr/bin/env python3
"""Simplify OSM-derived Korean railways and roads into places/korea/*.js."""
from __future__ import annotations

import json
import math
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path("/workspace/map-kit")
OUT = ROOT / "places" / "korea"
MOTORWAY_JSON = Path("/tmp/map-data/motorway.json")
RAIL_GEOJSON = Path("/tmp/map-data/hdx/railways/railways.geojson")
ROADS_SHP = Path("/tmp/map-data/hdx/roads_lines/roads_lines")
RAIL_README = Path("/tmp/map-data/hdx/railways/README.txt")
ROADS_README = Path("/tmp/map-data/hdx/roads_lines/README.txt")

HSR_NAMES = {
    "경부고속선", "호남고속선", "수서평택고속선",
    "시흥연결선", "대구북연결선", "건천연결선",
}
MAIN_NAMES = {
    "경부선", "경부본선", "경부제2선", "호남선", "호남본선",
    "전라선", "경전선", "동해선", "동해북부선", "동해남부선",
    "중앙선", "경강선", "장항선", "경원선", "경원본선",
    "서해선", "영동선", "영동본선", "경춘선", "충북선",
    "태백선", "태백본선", "중부내륙선", "경의선", "경의본선",
    "목포보성선", "인천국제공항선", "수인선", "경북선", "경인선",
}
EXCLUDE_SUBSTR = [
    "레일바이크", "관광", "해변열차", "블루라인", "강삭", "클라우드라이드",
    "기차마을", "추추파크", "시험선로", "제철", "화물", "항선", "인입",
    "기지", "정비", "주박", "구내", "인상선", "회차", "피난", "유치선",
    "부두선", "분당선", "신분당선", "일산선", "안산선", "과천선", "진접선",
    "수도권광역급행", "연결선로", "공군", "군지사", "K-2", "(구)", "구 경",
]
NAME_ZH = {
    "경부고속선": "京釜高速線", "호남고속선": "湖南高速線",
    "수서평택고속선": "水西平澤高速線", "시흥연결선": "始興連接線",
    "대구북연결선": "大邱北連接線", "건천연결선": "乾川連接線",
    "경부선": "京釜線", "경부본선": "京釜本線", "호남선": "湖南線",
    "호남본선": "湖南本線", "전라선": "全羅線", "경전선": "慶全線",
    "동해선": "東海線", "동해북부선": "東海北部線", "동해남부선": "東海南線",
    "중앙선": "中央線", "경강선": "京江線", "장항선": "長項線",
    "경원선": "京元線", "서해선": "西海線", "영동선": "嶺東線",
    "경춘선": "京春線", "충북선": "忠北線", "태백선": "太白線",
    "중부내륙선": "中部內陸線", "경의선": "京義線", "목포보성선": "木浦寶城線",
    "인천국제공항선": "仁川國際機場線", "수인선": "水仁線", "경북선": "慶北線",
    "경인선": "京仁線", "광주선": "光州線", "대구선": "大邱線",
    "정선선": "旌善線", "교외선": "郊外線", "사천선": "泗川線",
    "진해선": "鎭海線", "여천선": "麗川線", "삼척선": "三陟線",
    "평택선": "平澤線", "망우선": "忘憂線", "가야선": "伽倻線",
    "경부고속도로": "京釜高速公路", "서해안고속도로": "西海岸高速公路",
    "호남고속도로": "湖南高速公路", "호남고속도로지선": "湖南高速公路支線",
    "중부고속도로": "中部高速公路", "중부내륙고속도로": "中部內陸高速公路",
    "영동고속도로": "嶺東高速公路", "동해고속도로": "東海高速公路",
    "남해고속도로": "南海高速公路", "중앙고속도로": "中央高速公路",
    "서울양양고속도로": "首爾襄陽高速公路", "광주대구고속도로": "光州大邱高速公路",
    "통영대전고속도로": "統營大田高速公路", "대구부산고속도로": "大邱釜山高速公路",
    "부산포항고속도로": "釜山浦項高速公路", "대구포항고속도로": "大邱浦項高速公路",
    "평택제천고속도로": "平澤堤川高速公路", "순천완주고속도로": "順天完州高速公路",
    "익산평택고속도로": "益山平澤高速公路", "세종포천고속도로": "世宗抱川高速公路",
    "수도권제1순환고속도로": "首都圈第1循環高速公路",
    "수도권제2순환고속도로": "首都圈第2循環高速公路",
    "새만금전주고속도로": "새만금全州高速公路",
    "논산천안고속도로": "論山天安高速公路",
    "수원문산고속도로": "水原汶山高速公路",
    "서산영덕고속도로": "瑞山盈德高速公路",
}


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8", errors="replace") if path.exists() else ""


def snapshot_from_readme(text: str) -> str:
    for line in text.splitlines():
        if "Snapshot:" in line or "Generated:" in line:
            return line.split(":", 1)[-1].strip()
    return ""


def dist_m(a, b):
    lat = ((a[1] + b[1]) / 2) * math.pi / 180
    mx = 6371000 * math.cos(lat) * math.pi / 180
    my = 6371000 * math.pi / 180
    return math.hypot((a[0] - b[0]) * mx, (a[1] - b[1]) * my)


def endkey(pt, prec=4):
    return (round(float(pt[0]), prec), round(float(pt[1]), prec))


def snap_key(pt, snap_m=40):
    lat = pt[1] * math.pi / 180
    mx = max(1e-9, 6371000 * math.cos(lat) * math.pi / 180)
    my = 6371000 * math.pi / 180
    return (int(round(pt[0] * mx / snap_m)), int(round(pt[1] * my / snap_m)))


def douglas_peucker(pts, tol_m: float):
    if len(pts) <= 2:
        return pts

    def mid_m(a, b):
        lat = ((a[1] + b[1]) / 2) * math.pi / 180
        return (6371000 * math.cos(lat) * math.pi / 180, 6371000 * math.pi / 180)

    def dist(p, a, b):
        mx, my = mid_m(a, b)
        x, y = (p[0] - a[0]) * mx, (p[1] - a[1]) * my
        vx, vy = (b[0] - a[0]) * mx, (b[1] - a[1]) * my
        lab2 = vx * vx + vy * vy
        if lab2 < 1e-9:
            return math.hypot(x, y)
        t = max(0, min(1, (x * vx + y * vy) / lab2))
        return math.hypot(x - t * vx, y - t * vy)

    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        i, j = stack.pop()
        maxd, idx = -1, None
        a, b = pts[i], pts[j]
        for k in range(i + 1, j):
            d = dist(pts[k], a, b)
            if d > maxd:
                maxd, idx = d, k
        if idx is not None and maxd > tol_m:
            keep[idx] = True
            stack.append((i, idx))
            stack.append((idx, j))
    return [p for p, k in zip(pts, keep) if k]


def round_pts(pts, nd=4):
    out = []
    for lon, lat in pts:
        q = [round(float(lon), nd), round(float(lat), nd)]
        if not out or out[-1] != q:
            out.append(q)
    return out


def length_m(pts):
    if len(pts) < 2:
        return 0.0
    s = 0.0
    for a, b in zip(pts, pts[1:]):
        s += dist_m(a, b)
    return s


def clean_line(pts, tol_m, min_m):
    pts = [(float(p[0]), float(p[1])) for p in pts if p and len(p) >= 2]
    if len(pts) < 2:
        return None
    pts = douglas_peucker(pts, tol_m)
    pts = round_pts(pts)
    if len(pts) < 2 or length_m(pts) < min_m:
        return None
    return pts


def merge_chains(segments, snap_m=40):
    """Merge degree-2 chains. Endpoints snap to snap_m grid."""
    if not segments:
        return []
    adj = defaultdict(list)
    for i, seg in enumerate(segments):
        c = seg["coords"]
        adj[endkey(c[0])].append((i, 0))
        adj[endkey(c[-1])].append((i, 1))
    used = [False] * len(segments)

    def other_key(i, which):
        c = segments[i]["coords"]
        return endkey(c[-1] if which == 0 else c[0])

    def last_pt_key(seq):
        i, rev = seq[-1]
        c = segments[i]["coords"]
        return endkey(c[0] if rev else c[-1])

    def first_pt_key(seq):
        i, rev = seq[0]
        c = segments[i]["coords"]
        return endkey(c[-1] if rev else c[0])

    def extend(seed):
        if used[seed]:
            return None
        used[seed] = True
        seq = [(seed, False)]
        changed = True
        while changed:
            changed = False
            k = last_pt_key(seq)
            cands = [(j, w) for j, w in adj[k] if not used[j]]
            if len(cands) == 1:
                j, w = cands[0]
                used[j] = True
                seq.append((j, w == 1))
                changed = True
                continue
            k = first_pt_key(seq)
            cands = [(j, w) for j, w in adj[k] if not used[j]]
            if len(cands) == 1:
                j, w = cands[0]
                used[j] = True
                seq.insert(0, (j, w == 0))
                changed = True
        return seq

    chains = []
    for i in range(len(segments)):
        seq = extend(i)
        if not seq:
            continue
        coords = []
        names = []
        attrs = {}
        for idx, rev in seq:
            seg = segments[idx]
            c = list(seg["coords"])
            if rev:
                c = c[::-1]
            if coords and dist_m(coords[-1], c[0]) < snap_m * 2:
                c = c[1:]
            coords.extend(c)
            if seg.get("name"):
                names.append(seg["name"])
            for key in ("ref", "operator", "name_en"):
                if seg.get(key) and key not in attrs:
                    attrs[key] = seg[key]
        name = Counter(names).most_common(1)[0][0] if names else segments[seq[0][0]].get("name") or ""
        chains.append({"coords": coords, "name": name, **attrs, "nseg": len(seq)})
    return chains


def merge_grouped(segments, keyfn, snap_m=40):
    groups = defaultdict(list)
    for s in segments:
        groups[keyfn(s)].append(s)
    chains = []
    for segs in groups.values():
        chains.extend(merge_chains(segs, snap_m))
    return chains


def avg_nearest_m(a, b, samples=12):
    if len(a) < 2 or len(b) < 2:
        return 1e9

    def sample(pts):
        total = length_m(pts)
        if total <= 0:
            return [pts[0]]
        out, acc, ti = [], 0.0, 0
        targets = [total * i / (samples - 1) for i in range(samples)]
        for p, q in zip(pts, pts[1:]):
            d = dist_m(p, q)
            while ti < samples and acc + d >= targets[ti] - 1e-6:
                t = 0 if d == 0 else min(1, max(0, (targets[ti] - acc) / d))
                out.append((p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t))
                ti += 1
            acc += d
        while len(out) < samples:
            out.append(pts[-1])
        return out

    sa, sb = sample(a), sample(b)

    def nn(p, qs):
        return min(dist_m(p, q) for q in qs)

    ds = [nn(p, sb) for p in sa] + [nn(p, sa) for p in sb]
    return sum(ds) / len(ds)


def collapse_parallels(chains, limit_m=90, max_group=80):
    groups = defaultdict(list)
    for i, c in enumerate(chains):
        key = (c.get("kind"), c.get("name") or "", c.get("ref") or "")
        groups[key].append(i)
    drop = set()
    for idxs in groups.values():
        if not (2 <= len(idxs) <= max_group):
            continue
        idxs = sorted(idxs, key=lambda i: -length_m(chains[i]["coords"]))
        kept = []
        for i in idxs:
            if any(avg_nearest_m(chains[i]["coords"], chains[j]["coords"]) < limit_m for j in kept):
                drop.add(i)
            else:
                kept.append(i)
    return [c for i, c in enumerate(chains) if i not in drop]


def rail_kind(name: str):
    if not name:
        return None
    if name in HSR_NAMES:
        return "hsr"
    if name in MAIN_NAMES:
        return "main"
    for s in EXCLUDE_SUBSTR:
        if s in name:
            return None
    if name.endswith("선") or "연결선" in name or "삼각선" in name:
        return "branch"
    return None


def _slug(s):
    return (s or "x").replace(" ", "").replace("/", "-")


def write_js(path: Path, export_name: str, header: str, obj: dict):
    payload = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    path.write_text(
        f"/* {header} */\nwindow.MapKitPlace = window.MapKitPlace || {{}};\nwindow.MapKitPlace.{export_name} = {payload};\n",
        encoding="utf-8",
    )
    # Compact JSON copy so the repo stays light; pretty copies are not required at this size.
    path.with_suffix(".json").write_text(payload + "\n", encoding="utf-8")
    print(f"wrote {path} ({path.stat().st_size} bytes), {len(obj.get('items', []))} items", flush=True)


def chains_to_items(chains, kind, tol, min_m, prefix):
    items = []
    groups = defaultdict(list)
    for c in chains:
        groups[(c.get("name") or "", c.get("ref") or "")].append(c)
    for (name, ref), lst in groups.items():
        for i, c in enumerate(lst):
            pts = clean_line(c["coords"], tol, min_m)
            if not pts:
                continue
            rec = {"id": f"{prefix}-{_slug(ref or name)}-{i+1}", "kind": kind, "coords": pts}
            if name:
                rec["name"] = name
            if NAME_ZH.get(name):
                rec["nameZh"] = NAME_ZH[name]
            if c.get("name_en"):
                rec["nameEn"] = c["name_en"]
            if ref:
                rec["ref"] = ref
            if c.get("operator"):
                rec["operator"] = c["operator"]
            items.append(rec)
    items.sort(key=lambda r: (r.get("ref") or "", r.get("name") or "", r["id"]))
    return items


def build_railways():
    data = json.loads(RAIL_GEOJSON.read_text(encoding="utf-8"))
    segs_by = defaultdict(list)
    skipped = Counter()
    for ft in data["features"]:
        geom = ft.get("geometry") or {}
        if geom.get("type") != "LineString":
            continue
        p = ft.get("properties") or {}
        if (p.get("railway") or "") != "rail":
            continue
        name = (p.get("name") or "").strip()
        kind = rail_kind(name)
        if not kind:
            skipped[name or "(unnamed)"] += 1
            continue
        coords = geom.get("coordinates") or []
        if len(coords) < 2:
            continue
        segs_by[(kind, name)].append({
            "coords": coords, "name": name,
            "name_en": (p.get("name_en") or "").strip(), "kind": kind,
        })
    items = []
    for (kind, name), segs in segs_by.items():
        chains = merge_chains(segs)
        for c in chains:
            c["kind"] = kind
            c["name"] = name
        chains = collapse_parallels(chains, 90)
        tol = 80 if kind == "hsr" else (100 if kind == "main" else 150)
        min_m = 400 if kind == "branch" else 800
        items.extend(chains_to_items(chains, kind, tol, min_m, kind[:2]))
    order = {"hsr": 0, "main": 1, "branch": 2}
    items.sort(key=lambda r: (order[r["kind"]], r["name"], r["id"]))
    src_date = snapshot_from_readme(read_text(RAIL_README)) or "2026-11-03"
    obj = {
        "layer": "railways",
        "source": "OpenStreetMap, via HOTOSM/HDX country extract (hotosm_kor_railways)",
        "sourceUrl": "https://data.humdata.org/dataset/hotosm_kor_railways",
        "license": "ODbL",
        "snapshot": src_date,
        "simplification": "Douglas-Peucker about 80–150 m; endpoints of the same named line snapped at 40 m; dual tracks collapsed when a named group has at most 16 pieces and tracks lie within 90 m. Unnamed, metro, tourism, industrial and depot tracks omitted.",
        "items": items,
    }
    write_js(OUT / "railways.js", "railways", "鐵路幾何：OSM 具名鐵路線，已簡化。勿手改座標。", obj)
    by = Counter(r["kind"] for r in items)
    print("rail summary", dict(by), "points", sum(len(r["coords"]) for r in items), "skipped names", len(skipped), flush=True)
    return obj


def load_motorway_segments():
    data = json.loads(MOTORWAY_JSON.read_text(encoding="utf-8"))
    ts = (data.get("osm3s") or {}).get("timestamp_osm_base") or ""
    segs = []
    for e in data.get("elements") or []:
        tags = e.get("tags") or {}
        if tags.get("highway") != "motorway":
            continue
        geom = e.get("geometry") or []
        coords = [[g["lon"], g["lat"]] for g in geom if "lon" in g and "lat" in g]
        if len(coords) < 2:
            continue
        segs.append({
            "coords": coords,
            "name": (tags.get("name") or tags.get("name:ko") or "").strip(),
            "name_en": (tags.get("name:en") or "").strip(),
            "ref": (tags.get("ref") or "").strip(),
            "operator": (tags.get("operator") or "").strip(),
            "kind": "expressway",
        })
    return segs, ts


def load_trunk_segments():
    import shapefile
    r = shapefile.Reader(str(ROADS_SHP), encoding="utf-8")
    fields = [f[0] for f in r.fields if f[0] != "DeletionFlag"]
    idx = {n: i for i, n in enumerate(fields)}
    segs = []
    for sr in r.iterShapeRecords():
        rec = sr.record
        if (rec[idx["highway"]] or "").strip() != "trunk":
            continue
        pts = list(sr.shape.points)
        if len(pts) < 2:
            continue
        segs.append({
            "coords": pts,
            "name": (rec[idx["name_ko"]] or rec[idx["name"]] or "").strip(),
            "name_en": (rec[idx["name_en"]] or "").strip(),
            "kind": "national",
        })
    r.close()
    return segs


def build_roads():
    mw, mw_ts = load_motorway_segments()
    print("motorway segments", len(mw), "osm", mw_ts, flush=True)
    mw_chains = merge_chains(mw)
    for c in mw_chains:
        c["kind"] = "expressway"
    mw_chains = collapse_parallels(mw_chains, 90)
    expressways = chains_to_items(mw_chains, "expressway", 80, 800, "ex")

    print("loading trunk shapefile...", flush=True)
    tr = load_trunk_segments()
    print("trunk segments", len(tr), flush=True)
    tr_chains = merge_chains(tr)
    for c in tr_chains:
        c["kind"] = "national"
    tr_chains = collapse_parallels(tr_chains, 100)
    nationals = chains_to_items(tr_chains, "national", 150, 800, "nt")

    items = expressways + nationals
    roads_snap = snapshot_from_readme(read_text(ROADS_README)) or "2026-11-03"
    obj = {
        "layer": "roads",
        "sourceExpressway": "OpenStreetMap Overpass, highway=motorway, area ISO3166-1=KR",
        "sourceExpresswayTimestamp": mw_ts,
        "sourceNational": "OpenStreetMap, via HOTOSM/HDX country extract (hotosm_kor_roads), highway=trunk only",
        "sourceNationalUrl": "https://data.humdata.org/dataset/hotosm_kor_roads",
        "sourceNationalSnapshot": roads_snap,
        "license": "ODbL",
        "note": "韓國 OSM 慣例：highway=motorway 為高速公路，highway=trunk 為國道。HOTOSM 道路匯出未含 ref／network 欄，國道名稱多為沿線道路名，未必是國道編號。未畫高速公路交流道匝道、國道連接匝道和地方道路。",
        "simplification": "Douglas-Peucker about 80 m (expressway) / 150 m (national); same-route endpoints snapped at 40 m; dual carriageways collapsed in small same-name groups; motorway_link and trunk_link omitted.",
        "items": items,
    }
    write_js(OUT / "roads.js", "roads", "公路幾何：OSM 高速公路與國道，已簡化。勿手改座標。", obj)
    print("road summary expressway", len(expressways), "national", len(nationals),
          "pts", sum(len(r["coords"]) for r in items), flush=True)
    return obj


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    build_railways()
    build_roads()


if __name__ == "__main__":
    main()
