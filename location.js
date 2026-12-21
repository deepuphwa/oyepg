'use strict';
(() => {
  const button=document.getElementById('locate'), status=document.getElementById('location-status'), nearby=document.getElementById('nearby');
  if(!button||!status||!nearby) return;
  const areas=JSON.parse(document.getElementById('area-data').textContent);
  const rad=n=>n*Math.PI/180;
  const km=(lat,lng,a)=>{const dLat=rad(a.lat-lat),dLng=rad(a.lng-lng);const h=Math.sin(dLat/2)**2+Math.cos(rad(lat))*Math.cos(rad(a.lat))*Math.sin(dLng/2)**2;return 6371*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,h))));};
  const reset=()=>{button.disabled=false;nearby.replaceChildren();nearby.hidden=true;};
  button.hidden=false;
  button.addEventListener('click',()=>{
    reset();
    if(!window.isSecureContext||!navigator.geolocation){status.textContent='Location is unavailable. Please search by area or metro above.';return;}
    button.disabled=true;status.textContent='Finding nearby launch areas…';
    navigator.geolocation.getCurrentPosition(({coords})=>{
      reset();
      const matches=areas.filter(a=>Number.isFinite(a.lat)&&Number.isFinite(a.lng)).map(a=>({...a,distance:km(coords.latitude,coords.longitude,a)})).filter(a=>a.distance<=10).sort((a,b)=>a.distance-b.distance).slice(0,3);
      if(!matches.length){status.textContent='No supported launch area within 10 km. Search for your preferred area manually.';return;}
      status.textContent=(coords.accuracy>2000?'Your device location is imprecise. ':'')+'Nearby areas (approximate straight-line distance to metro reference points, not PGs):';
      for(const a of matches){const link=document.createElement('a');link.href='?'+new URLSearchParams({area:a.name}).toString()+'#results';link.textContent=`${a.name} · ${a.distance.toFixed(1)} km to ${a.anchor}`;nearby.append(link);}
      nearby.hidden=false;
    },err=>{reset();status.textContent=err.code===1?'Location permission was not granted. Search by area or metro instead.':err.code===3?'Location request timed out. Try again or search manually.':'Your location is unavailable. Search manually instead.';},{enableHighAccuracy:false,timeout:10000,maximumAge:60000});
  });
})();
