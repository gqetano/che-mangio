import sys, json, pyarrow.parquet as pq, pyarrow.fs as pafs
from concurrent.futures import ThreadPoolExecutor
from shapely import wkb
fs = pafs.S3FileSystem(anonymous=True, region="us-west-2")
R="overturemaps-us-west-2/release/2026-11-18.0/"
X0,Y0,X1,Y1 = 12.40,41.845,12.56,41.945
def bbox_rg(md, i):
    rg = md.row_group(i); s={}
    for c in range(rg.num_columns):
        col=rg.column(c); p=col.path_in_schema
        if p.startswith("bbox.") and col.statistics and col.statistics.has_min_max:
            s[p.split(".")[1]]=(col.statistics.min,col.statistics.max)
    if len(s)<4: return True
    return not (s["xmin"][0]>X1 or s["xmax"][1]<X0 or s["ymin"][0]>Y1 or s["ymax"][1]<Y0)
def work(path, cols):
    f=pq.ParquetFile(path, filesystem=fs); md=f.metadata
    rgs=[i for i in range(md.num_row_groups) if bbox_rg(md,i)]
    out=[]
    if not rgs: return out
    t=f.read_row_groups(rgs, columns=cols+["bbox","geometry"]).to_pylist()
    for r in t:
        b=r["bbox"]
        if b["xmin"]>X1 or b["xmax"]<X0 or b["ymin"]>Y1 or b["ymax"]<Y0: continue
        out.append(r)
    return out
theme, cols, outp = sys.argv[1], sys.argv[2].split(","), sys.argv[3]
files=[i.path for i in fs.get_file_info(pafs.FileSelector(R+theme)) if i.path.endswith(".parquet")]
res=[]
with ThreadPoolExecutor(16) as ex:
    for o in ex.map(lambda p: work(p,cols), files): res+=o
feats=[]
for r in res:
    g=wkb.loads(r["geometry"])
    props={c:r[c] for c in cols}
    feats.append({"type":"Feature","properties":props,"geometry":g.__geo_interface__})
json.dump({"type":"FeatureCollection","features":feats}, open(outp,"w"), default=str)
print(theme, len(feats))
