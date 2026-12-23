if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('.tilt').forEach(c=>{
 c.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-8px)`};
 c.onpointerleave=()=>c.style.transform=''});
