'use strict';
// cor de pele e de cabelo nos personagens novos: cores.png marca na pintura o que e pele (100) e cabelo (200)
window.CORES_HL_={"warriorF": 0.1041, "assassin": 0.2644, "mageF": 0.1471, "alado": 0.0287, "elfF": 0.0448, "elf": 0.0374, "assassinF": 0.0152, "warrior": 0.0287, "healerF": 0.0184, "mage": 0.0318, "healer": 0.0212, "aladoF": 0.4971};
{const carrega=loadArray;loadArray=async function(blob,srgb,n,more){const t=await carrega(blob,srgb,n,more);if(!srgb||!more)return t;
try{const op={premultiplyAlpha:'none',colorSpaceConversion:'none'},M=await createImageBitmap(await(await fetch('cores.png')).blob(),op),T=await createImageBitmap(more,op);
const cv_=document.createElement('canvas');cv_.width=cv_.height=512;const c=cv_.getContext('2d',{willReadFrequently:true});
const LAY=[84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227];gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);
LAY.forEach((L,i)=>{const l=L>=200?L-110:L-10,j=l-24;c.drawImage(M,(i%8)*512,Math.floor(i/8)*512,512,512,0,0,512,512);const m=c.getImageData(0,0,512,512).data;c.drawImage(T,(j%4)*512,Math.floor(j/4)*512,512,512,0,0,512,512);const d=c.getImageData(0,0,512,512);
for(let p=0;p<d.data.length;p+=4)if(m[p]>50&&d.data[p+3]>230)d.data[p+3]=m[p]>150?128:191;
gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,l,512,512,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(d.data.buffer))});
M.close();T.close();gl.generateMipmap(gl.TEXTURE_2D_ARRAY)}catch(e){console.error('cores',e)}return t}}
// o primeiro tom de pele do menu e a pintura original
{const o=applyLook;applyLook=function(a,s){o(a,s);if(/^(warrior|elf|mage|assassin|healer|alado)F?$/.test(a.model)){const b=lin(SKINS[0]);a.ap.skin=a.ap.skin.map((v,i)=>v/b[i])}}}
