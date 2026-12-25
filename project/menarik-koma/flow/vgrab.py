# ambil video tile ke-n (urut dari terbaru): hover lalu fetch src
import subprocess,json,base64,os,sys
O=os.environ.get('ORCA_CLI_COMMAND','orca');P='ID_HALAMAN_FLOW'
def ev(x):
    d=json.loads(subprocess.run([O,'eval','--page',P,'--expression',x,'--json'],capture_output=True,text=True,timeout=60).stdout)
    r=d.get('result');return (r.get('value',r.get('result')) if isinstance(r,dict) else r) if d.get('ok') else d
print(ev("[...document.querySelectorAll('[role=group]')].slice(0,20).map((g,i)=>i+' '+(g.getAttribute('aria-label')||'')+' imgs='+[...g.querySelectorAll('img,video')].map(e=>e.tagName+':'+e.src.slice(28,50)).join(',')).join('\\n')"))
