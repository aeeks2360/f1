// FORM GEÇİŞLERİ
function showRegister(){
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
    document.getElementById("title").innerText = "Kayıt Ol";
}

function showLogin(){
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";
    document.getElementById("title").innerText = "Giriş Yap";
}

// KAYIT OL
document.getElementById("registerForm").addEventListener("submit", function(e){
    e.preventDefault();
    const username = this.querySelectorAll("input")[0].value;
    const email = this.querySelectorAll("input")[1].value;
    const password = this.querySelectorAll("input")[2].value;

    if(password.length < 4) {
        alert("Şifre en az 4 karakter olmalıdır!");
        return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Kayıt başarılı! Şimdi giriş yapabilirsin.");
    showLogin();
});

// GİRİŞ YAP
document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();
    const girilenKullanici = this.querySelectorAll("input")[0].value;
    const girilenSifre = this.querySelectorAll("input")[1].value;
    
    const kayitliKullanici = localStorage.getItem("username");
    const kayitliSifre = localStorage.getItem("password");

    if(girilenKullanici === kayitliKullanici && girilenSifre === kayitliSifre){
        // Başarılı giriş animasyonu hissi
        alert("Giriş başarılı! Dashboard'a yönlendiriliyorsunuz.");
        window.location.href = "menü.html"; 
    } else {
        alert("Kullanıcı adı veya şifre hatalı!");
    }
});