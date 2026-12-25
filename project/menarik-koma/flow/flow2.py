# flow.py promptfile assetName[#n] ... : tempel aset, isi prompt, generate gambar bila 0 kredit
import subprocess,sys,os,re,time
O=os.environ.get('ORCA_CLI_COMMAND','orca');P='ID_HALAMAN_FLOW'
def o(c,*a):return subprocess.run([O,c,'--page',P,*a],capture_output=True,text=True,timeout=60).stdout
def snap():return o('snapshot')
def ref(pat,s=None,n=0):
    for _ in range(6):
        m=[l for l in (s or snap()).splitlines() if re.search(pat,l)]
        if len(m)>n or s: break
        time.sleep(1)
    if len(m)<=n: sys.exit('tidak ada: '+pat)
    return re.search(r'ref=(e\d+)',m[n]).group(1)
for l in snap().splitlines():
    if 'button "Clear prompt"' in l: o('click','--element',re.search(r'ref=(e\d+)',l).group(1)); time.sleep(1.2); break
for a in sys.argv[2:]:
    name,_,n=a.partition('#')
    o('click','--element',ref('Add ingredients to the prompt')); time.sleep(1.5)
    o('fill','--element',ref('textbox "Search assets'),'--value',name.lstrip('~')); time.sleep(1.5)
    o('click','--element',ref(name[1:] if name[0]=='~' else 'option "'+re.escape(name),n=int(n or 0))); time.sleep(1)
    m=re.search(r'button "Add to prompt" .*?ref=(e\d+)',snap())
    if m: o('click','--element',m.group(1))
    time.sleep(1.5)
o('fill','--element',ref('textbox "What do you want'),'--value',open(sys.argv[1]).read().strip()); time.sleep(.5)
o('click','--element',ref('Settings trigger')); time.sleep(1.5)
s=snap(); ok='link "0 credits"' in s and 'Nano Banana 3' in s and re.search(r'radio "Image" \[checked=true',s)
o('keypress','--key','Escape'); time.sleep(.7)
n=len(re.findall('button "Ingredient',snap())); print('ingredients',n)
if n!=len(sys.argv)-2: sys.exit('jumlah acuan salah')
if not ok: sys.exit('BUKAN 0 kredit / model lain; batal')
print(o('click','--element',ref('Start generation')).splitlines()[0])
