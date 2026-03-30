

    const btn=document.getElementById("btn");
    const box=document.getElementById("box");
    const btn2=document.getElementById("btn2");
    const cont=document.getElementById("con");
    const input = document.querySelector("input");

    btn.addEventListener("click",() =>{
    box.classList.add("active");
    cont.classList.add("active");
  
     input.value = "";
});

    btn2.addEventListener("click", () => {
    box.classList.remove("active");
    cont.classList.remove("active");
   });
    