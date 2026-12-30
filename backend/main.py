import asyncio,importlib.util,struct,os,numpy as np
from fastapi import FastAPI,WebSocket,WebSocketDisconnect
from scenes import SCENES
app=FastAPI(); here=os.path.dirname(__file__)
pool=[]; count=0; limit=asyncio.Semaphore(40); eyes=asyncio.Semaphore(5)
def new_eye():
    global count
    count+=1
    spec=importlib.util.spec_from_file_location(f"eye{count}",os.path.join(here,"eye.py"))
    m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.init(5,9,70)
    return m
def pack(code,rgb):
    r,c=code.shape
    return struct.pack("<HH",c,r)+code.tobytes()+rgb.tobytes()
def eye_frame(m,t,dt):
    idx,q=m.render_cells(t,dt)
    codes=np.frombuffer(m.RAMP.encode(),np.uint8)
    return pack(codes[idx],(q.astype(np.int32)*255//(m.QL-1)).astype(np.uint8))
@app.websocket("/ws/eye")
async def eye(ws:WebSocket):
    await ws.accept()
    async with eyes:
        m=pool.pop() if pool else await asyncio.to_thread(new_eye)
        m.reset(); last=0
        try:
            while True:
                t=float((await ws.receive_json())["t"])
                dt=min(max(t-last,0),.1); last=t
                await ws.send_bytes(await asyncio.to_thread(eye_frame,m,t,dt))
        except WebSocketDisconnect: pass
        finally: pool.append(m)
@app.websocket("/ws/{name}")
async def scene(ws:WebSocket,name:str):
    await ws.accept()
    fn=SCENES.get(name)
    if not fn: return await ws.close()
    async with limit:
        try:
            while True:
                d=await ws.receive_json()
                c=min(max(int(d["c"]),20),300); r=min(max(int(d["r"]),10),140)
                await ws.send_bytes(pack(*await asyncio.to_thread(fn,c,r,float(d["t"]))))
        except WebSocketDisconnect: pass
