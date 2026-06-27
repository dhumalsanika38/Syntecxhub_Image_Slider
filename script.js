let images=[
"https://picsum.photos/id/1015/700/400",
"https://picsum.photos/id/1025/700/400",
"https://picsum.photos/id/1035/700/400"
];

let index=0;

let slide=document.getElementById("slide");

let dots=document.getElementsByClassName("dot");

function showImage(){

slide.src=images[index];

for(let i=0;i<dots.length;i++){
dots[i].classList.remove("active");
}

dots[index].classList.add("active");

}

document.getElementById("next").onclick=function(){

index++;

if(index==images.length){
index=0;
}

showImage();

}

document.getElementById("prev").onclick=function(){

index--;

if(index<0){
index=images.length-1;
}

showImage();

}

setInterval(function(){

index++;

if(index==images.length){
index=0;
}

showImage();

},3000);