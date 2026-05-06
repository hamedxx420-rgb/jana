document.querySelectorAll('a[href^="#"]').forEach(a=>{
 a.onclick=function(e){
 e.preventDefault();
 document.querySelector(this.getAttribute("href")).scrollIntoView({behavior:"smooth"});
 }
});