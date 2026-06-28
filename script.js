function entrar(){

let empresa=document.getElementById("empresa").value;

let tipo=document.getElementById("tipo").value;

if(empresa=="" || tipo==""){

alert("Preencha todos os campos.");

return;

}

if(tipo=="professor"){

alert("Bem-vindo Professor "+empresa);

}

else{

alert("Bem-vindo Empresa "+empresa);

}

}