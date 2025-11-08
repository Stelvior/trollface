const abrir = document.querySelector('#abrir')
const hiden = document.querySelector('#hiden')
const two = document.querySelector('#two')
const run = document.querySelector('#run')

abrir.addEventListener("click", () => {
    const nome = prompt("Olá, qual é o seu nome?")

    //tay g
    if(nome == "Ludy" || nome == "ludy" || nome == "Ludmila" || nome == "ludmila" || nome == "Lu" || nome == "lu") {
       alert("Minha nengue, tudo bem néh. O xere falou muito sobre ti, lhe bumbaste um poster\nEspero que gostes mano, esse é um projeto revolucionário")

       abrir.style.display = 'none';
       hiden.style.display = 'flex';
   }else{
       let conf = confirm(`o sistema não reconheceu seu nome.\nmas podemos continuar neh ${nome}?`)
       if(conf){
            abrir.style.display = 'none';
            hiden.style.display = 'flex';
        }else{
            abrir.style.display = 'flex';
            
        }
   }
   
})

run.addEventListener("click", ()=>{
   
    
        abrir.style.display = 'none';
        hiden.style.display = 'none';
        two.style.display = 'flex'
   
})