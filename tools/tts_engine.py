import ctypes, espeakng_loader, numpy as np, scipy.io.wavfile as wf, os
lib=ctypes.CDLL(espeakng_loader.get_library_path())
SR=lib.espeak_Initialize(1,0,espeakng_loader.get_data_path().encode(),0)  # AUDIO_OUTPUT_SYNCHRONOUS=1 returns sample rate
buf=[]
CB=ctypes.CFUNCTYPE(ctypes.c_int,ctypes.POINTER(ctypes.c_short),ctypes.c_int,ctypes.c_void_p)
def cb(wav,n,ev):
    if wav and n>0: buf.append(np.ctypeslib.as_array(wav,shape=(n,)).copy())
    return 0
cbf=CB(cb); lib.espeak_SetSynthCallback(cbf)
def speak(text,voice,rate=150):
    buf.clear()
    lib.espeak_SetVoiceByName(voice.encode())
    lib.espeak_SetParameter(1,rate,0)
    b=text.encode()
    lib.espeak_Synth(b,len(b)+1,0,0,0,1,None,None)   # espeakCHARS_UTF8=1
    lib.espeak_Synchronize()
    return np.concatenate(buf) if buf else np.zeros(100,dtype=np.int16)
if __name__=="__main__":
    a=speak("আমি কাল অফিসে যাব","bn"); b=speak("meeting is at three","en-us")
    print(SR,len(a),len(b))
    wf.write("/tmp/t.wav",SR,np.concatenate([a,np.zeros(2000,dtype=np.int16),b]))
