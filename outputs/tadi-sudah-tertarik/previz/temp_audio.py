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
thud(2.2);tap(2.46,.043);notification(2.64)
tap(5.26,.048,lo=155);tap(5.8);tap(9.4);
for t in [9.69,9.81,9.93,10.05,10.17,10.29,10.41,10.53,13.35,13.48,13.61,13.74,13.87,14.00,14.13,14.26]:tap(t,.044,.04,160)
tap(14.43,.065);tap(15.52,.082)
for t in [16.55,16.9,17.65,18.65,19.0,19.85]:scroll(t)
tap(20.96,.076);tap(21.92,.070);tap(22.82,.075);tap(24.45,.035);tap(25.02,.043);tap(25.62,.027);tap(28.15,.019)
p=Path(__file__).resolve().parent/'render'/'temp-foley-v2.wav'
with wave.open(str(p),'wb') as f:
 f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes(np.int16(np.clip(y,-1,1)*32767).tobytes())
print(p)
