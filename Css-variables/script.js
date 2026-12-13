const inputs = document.querySelectorAll(".controls input");



function handleUpdate(e){
    const suffix = e.target.dataset.sizing ||"";
        document.documentElement.style.setProperty(`--${e.target.name}`, e.target.value + suffix);

}


    inputs.forEach((input)=> {
        input.addEventListener("input", handleUpdate);
    })
