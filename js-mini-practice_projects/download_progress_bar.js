let count = 0;
let progress = document.querySelector(".progress-bar")
let prtext = document.querySelector("#progress-text")
let h2 = document.querySelector("#h2")
let dwnBtn = document.querySelector("#downloadBtn")

dwnBtn.addEventListener("click", function(){

let clt = setInterval(function(){
    if(count <= 99){
        count++;
        progress.style.width = `${count}%`;
        prtext.textContent = `${count}%`;
    }else{
        h2.textContent = "Downlode Complete..";
        clearInterval(clt);
    }
},50)
})