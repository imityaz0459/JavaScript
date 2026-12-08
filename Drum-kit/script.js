window.addEventListener("keydown", (e) => {

    const box = document.querySelector(`.key[data-key="${e.key.toLowerCase()}"]`);  
    if (!box) return;

    const audio = box.querySelector("audio");
    audio.currentTime = 0;
    audio.play();

    box.classList.add("playing");

                                       
});

const keys = document.querySelectorAll(".key");

keys.forEach((key) => {
    key.addEventListener("transitionend",() => {
      key.classList.remove("playing");  
    });
})


