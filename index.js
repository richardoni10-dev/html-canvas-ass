// const canvas = document.querySelector("#myCanvas");
// const ctx = canvas.getContext("2d");


// ctx.fillRect(100, 100, 300, 300);
// ctx.fillStyle ='brown';

// ctx.fillStyle ='green'
// ctx.beginPath();
// ctx.moveTo(100, 100);
// ctx.lineTo(400, 100);
// ctx.lineTo(250, 0);
// ctx.fillStyle();







const canvas = document.querySelector("#myCanvas");
const ctx = canvas.getContext("2d");




ctx.fillStyle = 'beige'; // 
ctx.fillRect(100, 100, 300, 300); 


ctx.fillStyle = '#4B2E0F'; 
ctx.beginPath();
ctx.moveTo(100, 100);
ctx.lineTo(400, 100);
ctx.lineTo(250, 0);
ctx.fill();


ctx.fillStyle = 'green';
ctx.fillRect(150, 150, 50, 50);
ctx.fillRect(300, 150, 50, 50);
ctx.fillRect(150, 225, 50, 50);
ctx.fillRect(300, 225, 50, 50); 
ctx.fillRect(150, 300, 50, 50);
ctx.fillRect(300, 300, 50, 50);

ctx.fillStyle = 'black';
ctx.fillRect(225, 300, 50, 100); 


const canvas1 = document.querySelector("#myCanvas1");
const ctx1 = canvas1.getContext("2d");
 let x = 0;
let speed = 6;
let radius = 50;
function animate(){
    ctx1.clearRect(0, 0, canvas1.width, canvas1.height);
    ctx1.beginPath();
    ctx1.arc(x, 50, radius, 0, 2 * Math.PI);
    ctx1.fill();
    x += speed;
    if (x + radius >= canvas1.width){
        speed = -speed;
        ctx1.fillStyle = "red";
        x = canvas1.width - radius; 
    } else if (x - radius <= 0){
        speed = -speed;
        ctx1.fillStyle = "orange";
        x = radius; 
    }
    requestAnimationFrame(animate);
}
animate();