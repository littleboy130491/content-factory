"""Very quiet placeholder sound cues, not final sound design; no music.
Replace with actual recorded Foley in final edit.
"""
import wave, numpy as np
from pathlib import Path
SR=48000
r=np.random.default_rng(827)
n=30*SR; y=np.zeros(n,dtype=np.float64)
# office ventilation room-tone approximation: band-limited soft noise.
def smoothed_noise(n,win):
 a=r.standard_normal(n)
 return np.convolve(a,np.ones(win)/win,'same')
amb=smoothed_noise(n,40);y+=amb*.007+smoothed_noise(n,700)*.015
def place(t,s):
 p=int(t*SR);end=min(len(y),p+len(s));y[p:end]+=s[:end-p]
def tap(t,amp=.085,dur=.075,lo=180):
 u=np.arange(int(dur*SR))/SR;env=(1-np.exp(-u/.001))*np.exp(-u/.014)
 w=smoothed_noise(len(u),6);place(t,amp*(.60*w+.40*np.sin(2*np.pi*lo*u))*env)
def thud(t):
 u=np.arange(int(.20*SR))/SR;env=(1-np.exp(-u/.002))*np.exp(-u/.033)
 place(t,.21*(.6*smoothed_noise(len(u),13)+.4*np.sin(2*np.pi*92*u))*env)
def notification(t):
 u=np.arange(int(.19*SR))/SR;env=(1-np.exp(-u/.004))*np.exp(-u/.043)
 place(t,.037*np.sin(2*np.pi*1190*u)*env)
def scroll(t,d=.22,amp=.026):
 u=np.arange(int(d*SR))/SR;env=np.sin(np.pi*u/d)**2;place(t,amp*smoothed_noise(len(u),10)*env)
thud(3.05);tap(3.31,.043);notification(4.75)
tap(9.02,.048,lo=155);tap(9.7);tap(15.77,.082)
for t in [17.1,17.45,18.35,19.42,19.67,21.00,21.4]:scroll(t)
tap(23.07,.076);tap(24.45,.035);tap(25.02,.043);tap(25.62,.027);tap(28.15,.019)
p=Path(__file__).resolve().parent/'render'/'temp-foley.wav'
with wave.open(str(p),'wb') as f:
 f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes(np.int16(np.clip(y,-1,1)*32767).tobytes())
print(p)
