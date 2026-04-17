function funcionesMatematicas(event){
    //no recarga la pagina
    event.preventDefault();
    let numero=document.getElementById("numero").value;
    //calculo de raixz cuadrada
    var resultado=Math.sqrt(numero);
    var resultado2=Math.sin(numero);
    var resultado2=Math.pow(numero,3);
    document.getElementById("resultado").innerHTML="la raiz del numero:"+numero + "es"+ resultado + "<br> El valor de seno es " + resultado2 ;
}