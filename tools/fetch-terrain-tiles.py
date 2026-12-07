"""Download AWS Terrain Tiles (terrarium encoding) and mosaic into a numpy DEM per place."""
import urllib.request, os, math, io
import numpy as np
from PIL import Image

Z_BY_PLACE = {"taiwan": 8, "korea": 8, "hongkong": 12, "japan": 8}
boxes = {
    "taiwan": (21.68, 26.60, 117.95, 122.31),
    "korea": (32.50, 39.04, 124.10, 132.47),
    "hongkong": (22.13, 22.59, 113.80, 114.48),
    "japan": (23.90, 45.75, 122.70, 146.05),
}
out = os.path.join(os.environ["TEMP"], "mk_dem")
os.makedirs(out, exist_ok=True)
log = []

def tx(lon, Z): return (lon + 180) / 360 * 2 ** Z
def ty(lat, Z):
    r = math.radians(lat)
    return (1 - math.log(math.tan(r) + 1 / math.cos(r)) / math.pi) / 2 * 2 ** Z

for k, (la0, la1, lo0, lo1) in boxes.items():
    Z = Z_BY_PLACE[k]
    x0, x1 = int(tx(lo0, Z)), int(tx(lo1, Z))
    y0, y1 = int(ty(la1, Z)), int(ty(la0, Z))
    W, H = (x1 - x0 + 1) * 256, (y1 - y0 + 1) * 256
    mosaic = np.zeros((H, W), dtype=np.float32)
    try:
        for x in range(x0, x1 + 1):
            for y in range(y0, y1 + 1):
                url = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/%d/%d/%d.png" % (Z, x, y)
                img = Image.open(io.BytesIO(urllib.request.urlopen(url, timeout=60).read())).convert("RGB")
                a = np.asarray(img).astype(np.float32)
                e = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
                mosaic[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = e
        np.savez_compressed(os.path.join(out, k + ".npz"), dem=mosaic, z=Z, x0=x0, y0=y0)
        log.append("%s ok %dx%d max %.0f" % (k, W, H, mosaic.max()))
    except Exception as ex:
        log.append(k + " fail " + repr(ex))
open(os.path.join(out, "log.txt"), "w", encoding="utf-8").write("\n".join(log))
