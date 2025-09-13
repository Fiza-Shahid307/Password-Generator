let inputslider=document.getElementById("inputslider");
let slider=document.getElementById("slider");
let passbox=document.getElementById("passbox");
let lowercase=document.getElementById("lowercase");
let Uppercase=document.getElementById("uppercase");
let Numbers=document.getElementById("Numbers");
let symbols=document.getElementById("symbols");
let genbtn=document.getElementById("genbtn");

slider.textContent= inputslider.value;
inputslider.addEventListener('input',()=>{
    slider.textContent=inputslider.value;
})

genbtn.addEventListener("click",()=>{
    passbox.value=generatepassword();
})
let lowerchar = "abcdefghijklmnopqrstuvwxyz";
let upperchar ="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let allnumbers ="012345678";
let allsymbols="!@#$%^&*";

function generatepassword(){
    let genpassword="";
    let allchar="";
    
    allchar +=lowercase.checked ?lowerchar: "";
    allchar +=Uppercase.checked ?upperchar: "";
    allchar +=Numbers.checked ?allnumbers: "";
    allchar +=symbols.checked ?allsymbols: "";

  //You can dry run to understand it
  //math.random generates decimal value between 0 and 1
  //math.floor removes the decimal and give value
  
   let i=0;
   while(i< inputslider.value)
   { genpassword += allchar.charAt((Math.floor(Math.random()*allchar.length)));
    i++;
   }
    return genpassword;
}

