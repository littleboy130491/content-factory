# gen.py shot mode(B|A) detik : kirim satu klip; menolak bila biaya di panel != detik atau total > 52
import subprocess,sys,os,re,time
O=os.environ.get('ORCA_CLI_COMMAND','orca');P='ba366152-b645-4ec0-9ab1-6a7f8bd0067f';LOG='./project/tadi-sudah-tertarik/flow/kredit.log';CAP=183
R='./project/tadi-sudah-tertarik/refs/prompts/'
def o(c,*a):return subprocess.run([O,c,'--page',P,*a],capture_output=True,text=True,timeout=60).stdout
def snap():return o('snapshot')
def find(pat,s=None):
    for l in (s or snap()).splitlines():
        if re.search(pat,l):
            m=re.search(r'ref=(e\d+)',l)
            if m:return m.group(1)
def ref(pat):
    for _ in range(7):
        x=find(pat)
        if x:return x
        time.sleep(.8)
    sys.exit('tidak ada: '+pat)
def click(pat):o('click','--element',ref(pat))
shot,mode,sec=sys.argv[1],sys.argv[2],int(sys.argv[3]);kr=sec*3;NM=sys.argv[4]
used=sum(int(l.split()[2]) for l in open(LOG)) if os.path.exists(LOG) else 0
if used+kr>CAP:sys.exit('melewati batas kredit')
o('keypress','--key','Escape');time.sleep(.4)
x=find('button "Clear prompt"')
if x:o('click','--element',x);time.sleep(1)
click('Settings trigger');time.sleep(1)
click('radio "Video"');time.sleep(.7);click('radio "%s"'%('Ingredients' if mode=='B' else 'Frames'));time.sleep(.7)
def cur():
    m=re.search(r'"(\d+) Sec"',snap());return int(m.group(1)) if m else None
click('radio "720p');time.sleep(.6)
if 'Omni 1.2 Flash' not in snap():sys.exit('model lain')
c=cur()
if mode=='A' and c!=sec:
    o('focus','--element',ref('slider "Length"'))
    for _ in range(abs(sec-c)):o('keypress','--key','ArrowRight' if sec>c else 'ArrowLeft')
o('keypress','--key','Escape');time.sleep(.6)
for name in ([NM] if mode=='A' else NM.split('+')):
    click('button "Start" ' if mode=='A' else 'Add ingredients to');time.sleep(1.2)
    o('fill','--element',ref('textbox "Search assets'),'--value',name);time.sleep(1.4)
    o('click','--element',ref('option "'+re.escape(name)));time.sleep(1)
    x=find('button "Add to prompt"')
    if x:o('click','--element',x)
    time.sleep(1.2)
if len(sys.argv)>5:
    click('button "End" ');time.sleep(1.2)
    o('fill','--element',ref('textbox "Search assets'),'--value',sys.argv[5]);time.sleep(1.4)
    o('click','--element',ref('option "'+re.escape(sys.argv[5])));time.sleep(1)
    x=find('button "Add to prompt"')
    if x:o('click','--element',x)
    time.sleep(1.2)
    if find('button "End" '):sys.exit('BATAL: frame akhir tidak terpasang')
o('fill','--element',ref('textbox "What do you want'),'--value',open(R+f'omni-shot-{shot}.txt').read().strip());time.sleep(.5)
click('Settings trigger');time.sleep(1);s=snap()
ok=f'link "{kr} credits"' in s and re.search(r'radio "720p[^\n]*checked=true',s) and re.search(r'radio "x1" \[checked=true',s)
o('keypress','--key','Escape');time.sleep(.6);s=snap();n=len(re.findall('button "Ingredient" ',s))
if not ok or (mode=='B' and n!=2) or (mode=='A' and find('button "Start" ',s)):sys.exit(f'BATAL setelan ok={bool(ok)} acuan={n}')
for _ in range(8):
    x=find(r'"Start generation" \[ref')
    if x:break
    time.sleep(1)
else:sys.exit('tombol nonaktif')
print(shot,o('click','--element',x)[:14].strip());open(LOG,'a').write(f'{shot} {mode} {kr}\n');print('terpakai',used+kr)
