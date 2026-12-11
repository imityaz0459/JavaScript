const secondHand = document.querySelector(".second-hand");
const minHand = document.querySelector(".min-hand");
const hourHand = document.querySelector(".hour-hand");

function setDate  (){

    const now = new Date();

    // Seconds //
    
    const seconds = now.getSeconds();
    const secondsDegrees = (seconds /60) * 360 + 90;

    if(secondsDegrees === 90){
        secondHand.style.transition = "none";
    }else {
        secondHand.style.transition = "all 0.05s";
    }
    secondHand.style.transform = `rotate(${secondsDegrees}deg)`;

    // Minutes //

    const minutes = now.getMinutes();
    const minDegrees = ((minutes + seconds /60) / 60) * 360 + 90;
    minHand.style.transform = `rotate(${minDegrees}deg)`;
    
    //Hours // 

    const hours = now.getHours();
    const hourDegrees = ((hours + minutes /60) / 12) * 360 + 90;
    hourHand.style.transform = `rotate(${hourDegrees}deg)`;
    
}
setDate();
setInterval(setDate,1000);

