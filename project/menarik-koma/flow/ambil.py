import subprocess,json,base64,os,sys
O=os.environ.get('ORCA_CLI_COMMAND','orca');P='ID_HALAMAN_FLOW'
for a in sys.argv[1:]:
    i,n=a.split('=')
    x="(async()=>{const g=[...document.querySelectorAll('[role=group]')][%s];g.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,700));const i=g.querySelector('img');if(!i)return 'x,';const b=await(await fetch(i.src)).blob();return await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})})()"%i
    d=json.loads(subprocess.run([O,'eval','--page',P,'--expression',x,'--json'],capture_output=True,text=True,timeout=40).stdout).get('result');b=d.get('value',d.get('result')) if isinstance(d,dict) else d
    b=base64.b64decode((b or 'x,').split(',',1)[1]);open(n+'.jpg','wb').write(b);print(n,len(b),flush=True)
