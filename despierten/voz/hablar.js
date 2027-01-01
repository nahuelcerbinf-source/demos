// Voz sintética que corre en la compu. Piper (MIT), voz "davefx" (CC0), espeak-ng (GPLv3).
import {TtsSession} from './piper-tts-web.js';
const P=new URL('./piper_phonemize',import.meta.url).href;
const ses=TtsSession.create({voiceId:new URL(self.location).searchParams.get('v')||'es_ES-davefx-medium',
  progress:p=>p.total&&postMessage({baja:p.loaded/p.total}),
  wasmPaths:{onnxWasm:new URL('./',import.meta.url).href,piperData:P+'.data',piperWasm:P+'.wasm'}});
ses.then(()=>postMessage({lista:true}),e=>postMessage({falla:String(e)}));
let fila=Promise.resolve();
onmessage=({data:{id,texto}})=>{fila=fila.then(async()=>{try{const s=await ses,b=await s.predict(texto),a=await b.arrayBuffer();postMessage({id,audio:a},[a])}catch(e){postMessage({id,falla:String(e)})}})};
