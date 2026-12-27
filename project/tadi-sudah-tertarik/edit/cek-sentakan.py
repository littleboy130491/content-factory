import cv2,numpy as np,json,sys
import os; B=os.path.dirname(os.path.abspath(__file__))+'/'
J=json.load(open(B+'waktu.json'));R={'dinding':(20,180,760,1100),'kepala':(80,250,350,560),'badan':(330,480,280,460),'bawah':(480,640,250,500),'jari':(396,470,570,690),'bahu':(300,390,300,420),'lengan':(470,560,440,600)}
for fn in sys.argv[1:]:
    c=cv2.VideoCapture(B+fn);F=[]
    while 1:
        k,f=c.read()
        if not k:break
        F.append(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY).astype(np.float32))
    print(fn,len(F))
    for s,a,z in J['shot']:
        if s not in('01','03','05','08','10'):continue
        for n,(y0,y1,x0,x1) in R.items():
            w=cv2.createHanningWindow((x1-x0,y1-y0),cv2.CV_32F);v=np.array([cv2.phaseCorrelate(F[i][y0:y1,x0:x1],F[i+1][y0:y1,x0:x1],w)[0] for i in range(a,z-1)])
            med=np.array([np.median(v[max(0,i-3):i+4],0) for i in range(len(v))]);e=np.hypot(*(v-med).T);k=np.where(e>1.2)[0]
            print(s,n,'maks',round(float(e.max()),2),[(a+int(i)+1,round(float(e[i]),1)) for i in k][:14])
