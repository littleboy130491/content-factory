"""Render at 24 fps; only the existing FurniSolusi website is fetched from this repo.
No old storyboard images, music or AI-generated shots used.
"""
import argparse, os, subprocess, threading, pathlib, io, math
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
ROOT=pathlib.Path(__file__).resolve().parent
OUT=ROOT/'render'; OUT.mkdir(exist_ok=True); (ROOT/'assets').mkdir(exist_ok=True)
FPS=24
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0), partial(Quiet,directory=str(ROOT.parent)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}'
parser=argparse.ArgumentParser()
parser.add_argument('--test',action='store_true')
parser.add_argument('--start-frame',type=int,default=0)
parser.add_argument('--end-frame',type=int,default=720)
parser.add_argument('--output',default='animatic-v3-silent.mp4')
parser.add_argument('--chromium',default=os.environ.get('CHROMIUM','/tmp/chromium'))
args=parser.parse_args()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=args.chromium,args=['--no-sandbox','--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-gpu-sandbox','--disable-software-rasterizer=false'])
    web=b.new_page(viewport={'width':1280,'height':720}, device_scale_factor=1)
    web.goto(url+'/furnisolusi-homepage/index.html',wait_until='load');web.evaluate('document.fonts.ready')
    web.screenshot(path=str(ROOT/'assets/furnisolusi-screen.png'),full_page=True);web.close()
    page=b.new_page(viewport={'width':960,'height':540},device_scale_factor=1)
    page.on('pageerror',lambda e: print('PAGE ERROR',e,flush=True))
    page.on('console',lambda msg: print('CONSOLE', msg.text,flush=True) if msg.type=='error' else None)
    page.goto(url+'/previz/index.html?render=1',wait_until='load')
    page.wait_for_function('window.ready === true',timeout=30000)
    # Use direct Canvas readback: DOM added only to review player, render titles here.
    page.evaluate("""() => { const o=document.createElement('canvas');o.width=960;o.height=540;const c=o.getContext('2d');window.getFrame=(t,closing=true)=>{window.seek(t,false);c.drawImage(document.querySelector('canvas'),0,0);if(closing&&t>=24.5){const g=c.createLinearGradient(0,0,960,0);g.addColorStop(0,'rgba(20,24,29,.40)');g.addColorStop(.75,'transparent');c.fillStyle=g;c.fillRect(0,0,960,540);c.fillStyle='#fff';c.shadowColor='#10151b';c.shadowBlur=5;c.font='32px Georgia, serif';c.textAlign='left';if(t<28){c.fillText('Website Anda malah bikin kesempatan melayang?',55,452);if(t>=26)c.fillText('Segera konsultasikan dengan ahlinya.',55,492);}else{c.textAlign='center';c.font='52px Georgia, serif';c.fillText('Imajiner',480,287);}c.shadowBlur=0;}return o.toDataURL('image/jpeg',.93).split(',')[1];}; }""")
    import base64
    def frame(t,closing=True):
        return base64.b64decode(page.evaluate('([t,c])=>window.getFrame(t,c)',[t,closing]))
    if args.test:
        for t in [3.6,7.3,10.8,14.9,19.3,21.3,22.3,22.75,23.35]:
            (OUT/f'v3-test-{t:05.2f}.jpg').write_bytes(frame(t))
        print('Test frames ready',flush=True)
    else:
        proc=subprocess.Popen(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',str(OUT/args.output)],stdin=subprocess.PIPE)
        for i in range(args.start_frame,args.end_frame):
            data=frame(i/FPS)
            proc.stdin.write(data)
            if i%120==0:print(f'Frame {i}/{args.end_frame}',flush=True)
        proc.stdin.close()
        if proc.wait():raise RuntimeError('ffmpeg failed')
        print('Render completed',flush=True)
    b.close()
server.shutdown()
