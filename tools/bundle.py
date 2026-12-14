import sys,re,os
src,out=sys.argv[1],sys.argv[2]; d=os.path.dirname(src)
s=open(src).read()
def js(m):
    t=open(os.path.join(d,m.group(1))).read().replace("</script","<\\/script")
    return "<script>"+t+"</script>"
s=re.sub(r'<script src="([^"]+)"></script>',js,s)
s=re.sub(r'<link rel="stylesheet" href="(vendor/[^"]+)">',lambda m:"<style>"+open(os.path.join(d,m.group(1))).read()+"</style>",s)
open(out,"w").write(s); print(out,len(s)//1024,"KB")
