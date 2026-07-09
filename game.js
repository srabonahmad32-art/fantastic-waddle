const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let player = {
    x:100,
    y:100
};

function draw(){
    ctx.clearRect(0,0,800,600);

    ctx.fillStyle="blue";
    ctx.fillRect(player.x,player.y,32,32);

    requestAnimationFrame(draw);
}

window.addEventListener("keydown",e=>{
    if(e.key=="ArrowUp") player.y-=5;
    if(e.key=="ArrowDown") player.y+=5;
    if(e.key=="ArrowLeft") player.x-=5;
    if(e.key=="ArrowRight") player.x+=5;
});

draw();