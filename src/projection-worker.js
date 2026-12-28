import {renderer} from './studio3d.js';
const draw=renderer();
self.onmessage=e=>{
 const frame=draw(e.data);
 self.postMessage(frame,[frame.rgba.buffer]);
};
