function login(){
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if(u === "" || p === ""){
        alert("Completa los campos");
    } else {
        alert("Login simulado (luego lo conectamos a backend)");
    }
}