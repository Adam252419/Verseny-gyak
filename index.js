let szamlalo = 1 
/* alert("hello")    */
function fuggveny() {
  let elem = document.getElementById("szoveg")
  elem.innerHTML = "Bármilyen más szöveg" + szamlalo
  szamlalo++
  elem.style.background = "yellow"
  alert(elem.innerHTML +" "+ elem.innerHTML.length)
}

function kepcsere(){
    let elem = document.getElementById("kep")
    console.log(elem.src)
    
    if (elem.src == "http://127.0.0.1:5500/kep1.png"){
        elem.src = "js_kep2.png"
    }
    else {
        elem.src = "kep1.png"
    }
}
