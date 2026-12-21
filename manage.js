'use strict';
(()=>{
const rooms=document.querySelector('#rooms');
if(rooms){let next=rooms.children.length;const template=rooms.firstElementChild.cloneNode(true);document.querySelector('#add-room').addEventListener('click',()=>{if(rooms.children.length>=10)return;const row=template.cloneNode(true);row.querySelectorAll('input').forEach(input=>{input.name=input.name.replace(/rooms\[\d+\]/,`rooms[${next}]`);const key=input.name.split('[').pop().slice(0,-1);input.value=({occupancy:2,deposit:0,electricity:0,food:0,maintenance:0,total_beds:2,available_beds:0})[key]??'';});next++;rooms.append(row);row.querySelector('input').focus();});rooms.addEventListener('click',e=>{if(e.target.matches('.remove-room')&&rooms.children.length>1)e.target.closest('.room').remove();});}
document.querySelectorAll('.delete-form').forEach(f=>f.addEventListener('submit',e=>{if(!confirm('Remove this property from inventory?'))e.preventDefault();}));
})();
