"""Make a few smooth 'mountain outline' contours from the mosaicked terrain tiles.
usage: python tools/smooth-relief-outline.py <place> <level_m>[,<level_m>] <cell_deg> <sigma_cells> <min_len_deg|per-level list> <out.js>
"""
import sys, os, math, json
import numpy as np

place, levels, cell, sigma, out = sys.argv[1], [float(v) for v in sys.argv[2].split(",")], float(sys.argv[3]), float(sys.argv[4]), sys.argv[6]
if "," in sys.argv[5]:
    min_lens = [float(v) for v in sys.argv[5].split(",")]
    if len(min_lens) != len(levels):
        sys.exit("min_len 列表長度必須與高度層數相同")
else:
    min_lens = [float(sys.argv[5])] * len(levels)
d = np.load(os.path.join(os.environ["TEMP"], "mk_dem", place + ".npz"))
dem, Z, X0, Y0 = d["dem"], int(d["z"]), int(d["x0"]), int(d["y0"])
boxes = {"taiwan": (21.68, 26.60, 117.95, 122.31), "korea": (32.50, 39.04, 124.10, 132.47), "hongkong": (22.13, 22.59, 113.80, 114.48), "japan": (23.90, 45.75, 122.70, 146.05)}
la0, la1, lo0, lo1 = boxes[place]

# 1. resample mercator mosaic to a regular lon/lat grid, averaging a block of source pixels per cell
lons = np.arange(lo0, lo1 + 1e-9, cell)
lats = np.arange(la0, la1 + 1e-9, cell)
def px(lon): return ((lon + 180) / 360 * 2 ** Z - X0) * 256
def py(lat):
    r = np.radians(lat)
    return ((1 - np.log(np.tan(r) + 1 / np.cos(r)) / math.pi) / 2 * 2 ** Z - Y0) * 256
dem = np.where(dem < 0, -50, dem)  # sea floor flattened
grid = np.zeros((len(lats), len(lons)), dtype=np.float32)
xs = px(lons); ys = py(lats)
hx = max(1, int(round((px(lo0 + cell) - px(lo0)) / 2)))
for i, y in enumerate(ys):
    yi = int(round(y)); hy = max(1, int(round(abs(py(lats[i] + cell) - y) / 2)))
    for j, x in enumerate(xs):
        xi = int(round(x))
        blk = dem[max(0, yi - hy):yi + hy + 1, max(0, xi - hx):xi + hx + 1]
        grid[i, j] = blk.mean() if blk.size else -50

# 2. gaussian blur (separable) so outlines become smooth, broad shapes
r = int(math.ceil(sigma * 3))
k = np.exp(-0.5 * (np.arange(-r, r + 1) / sigma) ** 2); k /= k.sum()
pad = np.pad(grid, r, mode="edge")
pad = np.apply_along_axis(lambda v: np.convolve(v, k, mode="same"), 0, pad)
pad = np.apply_along_axis(lambda v: np.convolve(v, k, mode="same"), 1, pad)
g = pad[r:-r, r:-r]
g[0, :] = g[-1, :] = g[:, 0] = g[:, -1] = -50  # close every line inside the frame

# 3. marching squares -> segments -> polylines
def contour(level):
    segs = []
    H, W = g.shape
    def interp(p1, p2, v1, v2):
        t = (level - v1) / (v2 - v1)
        return (p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1]))
    for i in range(H - 1):
        for j in range(W - 1):
            c = [(i, j), (i, j + 1), (i + 1, j + 1), (i + 1, j)]
            v = [g[p] for p in c]
            idx = sum(1 << n for n in range(4) if v[n] >= level)
            if idx in (0, 15): continue
            edges = []
            for n in range(4):
                a, b = n, (n + 1) % 4
                if (v[a] >= level) != (v[b] >= level):
                    edges.append(interp(c[a], c[b], v[a], v[b]))
            if len(edges) == 2:
                segs.append((edges[0], edges[1]))
            elif len(edges) == 4:  # saddle: resolve by center value
                if (sum(v) / 4 >= level) == (v[0] >= level):
                    segs += [(edges[0], edges[1]), (edges[2], edges[3])]
                else:
                    segs += [(edges[0], edges[3]), (edges[1], edges[2])]
    key = lambda p: (round(p[0], 6), round(p[1], 6))
    adj = {}
    for s in segs:
        for a, b in ((s[0], s[1]), (s[1], s[0])):
            adj.setdefault(key(a), []).append(b)
    used = set(); lines = []
    for s in segs:
        e = (key(s[0]), key(s[1]))
        if e in used or (e[1], e[0]) in used: continue
        used.add(e)
        line = [s[0], s[1]]
        for direction in (0, 1):
            while True:
                tip = line[-1] if direction == 0 else line[0]
                nxt = None
                for q in adj.get(key(tip), []):
                    ed = (key(tip), key(q))
                    if ed not in used and (ed[1], ed[0]) not in used:
                        nxt = q; used.add(ed); break
                if nxt is None: break
                if direction == 0: line.append(nxt)
                else: line.insert(0, nxt)
        lines.append(line)
    return lines

def to_ll(p): return (lo0 + p[1] * cell, la0 + p[0] * cell)
def length(c): return sum(math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1]) for i in range(1, len(c)))
def dp(pts, tol):
    if len(pts) < 3: return pts
    a, b = np.array(pts[0]), np.array(pts[-1])
    ab = b - a; L = np.hypot(*ab)
    P = np.array(pts)
    D = P - a
    dists = np.abs(ab[0] * D[:, 1] - ab[1] * D[:, 0]) / L if L > 0 else np.hypot(D[:, 0], D[:, 1])
    i = int(np.argmax(dists))
    if dists[i] > tol:
        return dp(pts[:i + 1], tol)[:-1] + dp(pts[i:], tol)
    return [pts[0], pts[-1]]
def chaikin(pts, n=2):
    closed = pts[0] == pts[-1]
    for _ in range(n):
        q = [] if closed else [pts[0]]
        for i in range(len(pts) - 1):
            p0, p1 = pts[i], pts[i + 1]
            q += [(0.75 * p0[0] + 0.25 * p1[0], 0.75 * p0[1] + 0.25 * p1[1]), (0.25 * p0[0] + 0.75 * p1[0], 0.25 * p0[1] + 0.75 * p1[1])]
        if closed: q.append(q[0])
        else: q.append(pts[-1])
        pts = q
    return pts

items = []; report = []
for lv, min_len in zip(levels, min_lens):
    raw = contour(lv)
    kept = 0
    for ln in raw:
        c = [to_ll(p) for p in ln]
        if length(c) < min_len: continue
        c = dp(c, cell * 0.6)
        c = chaikin(c, 2)
        c = [[round(x, 4), round(y, 4)] for x, y in c]
        items.append({"value": int(lv), "coords": c}); kept += 1
    report.append("%d m: %d raw -> %d kept" % (lv, len(raw), kept))
verts = sum(len(i["coords"]) for i in items)
head = ("/* 山地輪廓（只看高低用）。來源：AWS Terrain Tiles（Mapzen terrarium，zoom %d；底層含 SRTM、ETOPO1 等公開 DEM），"
        "平均重採樣到 %.3f° 格網，高斯平滑 σ=%.1f 格（約 %.1f km），取 %s m，"
        "各層最短長度 %s，Douglas-Peucker 容差 %.3f°＋Chaikin 平滑 2 次。共 %d 條、%d 頂點。刻意平滑，不是精確等高線；由 tools/smooth-relief-outline.py 產生。 */\n"
        % (Z, cell, sigma, sigma * cell * 111, "/".join(str(int(v)) for v in levels),
           "/".join("%.2f°" % m for m in min_lens), cell * 0.6, len(items), verts))
body = "window.MapKitPlace = window.MapKitPlace || {};\nwindow.MapKitPlace.contours = " + json.dumps({"items": items}, separators=(",", ":")) + ";\n"
open(out, "w", encoding="utf-8").write(head + body)
open(os.path.join(os.environ["TEMP"], "mk_contour_log.txt"), "w", encoding="utf-8").write("\n".join(report) + "\nitems %d verts %d\n" % (len(items), verts))
