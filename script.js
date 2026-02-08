//your JS code here. If required.
const next=document.getElementById("next")
const prev=document.getElementById("prev")
let count=1
next.addEventListener('click',()=>{
	count++
	prev.disabled=false;
	const circle=document.querySelector(`circle-${count}`)
	circle.classList.add('active')
	if(count=5){
		next.disabled=true;
	}
})
prev.addEventListener('click',()=>{
	
})