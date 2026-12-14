import sys,re,os,base64
src,out=sys.argv[1],sys.argv[2]; d=os.path.dirname(src)
s=open(src).read()
def js(m):
    t=open(os.path.join(d,m.group(1))).read().replace("</script","<\\/script")
    return "<script>"+t+"</script>"
s=re.sub(r'<script src="([^"]+)"></script>',js,s)
s=re.sub(r'<link rel="stylesheet" href="(vendor/[^"]+)">',lambda m:"<style>"+open(os.path.join(d,m.group(1))).read()+"</style>",s)
s=re.sub(r'url\((fonts/[^)]+\.woff2)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode(open(os.path.join(d,m.group(1)),'rb').read()).decode()+')',s)
s=re.sub(r'src="(img/[^"]+\.png)"',lambda m:'src="data:image/png;base64,'+base64.b64encode(open(os.path.join(d,m.group(1)),'rb').read()).decode()+'"',s)
open(out,"w").write(s); print(out,len(s)//1024,"KB")
