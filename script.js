import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// Tvoj config ostaje isti
const firebaseConfig = {
    apiKey: "AIzaSyAWhBWW5Ck6eA5KO0Z4LSjuMALbES_FN4Y",
    authDomain: "kafic-si.firebaseapp.com",
    projectId: "kafic-si",
    storageBucket: "kafic-si.firebasestorage.app",
    messagingSenderId: "315370640176",
    appId: "1:315370640176:web:89f337b4bcfa9f53e3aef5",
    measurementId: "G-03MV5QJNQN"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// LOGIN FUNKCIJA
window.prijava = () => {
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    signInWithEmailAndPassword(auth, email, pass)
        .then(() => {
            document.getElementById('login-section').style.display = 'none';
            document.getElementById('app-section').style.display = 'block';
            ucitajStolove(); // NOVO: Poziva se odmah nakon prijave
            osvjeziListu();
        })
        .catch(err => alert("Greška pri prijavi: " + err.message));
};

// NOVO: Učitavanje stolova (Tabela 2)
window.ucitajStolove = () => {
    fetch('get_stolovi.php')
        .then(res => res.json())
        .then(data => {
            let html = '';
            data.forEach(s => {
                html += `<option value="${s.id}">Sto broj ${s.broj_stola}</option>`;
            });
            document.getElementById('odabrani-sto').innerHTML = html;
        });
};

// PRIKAZ ARTIKALA (Tabela 1)
window.osvjeziListu = () => {
    fetch('read.php').then(res => res.json()).then(data => {
        let html = '';
        data.forEach(a => {
            html += `
            <div class="item">
                <span>${a.naziv} - ${a.cijena} KM</span>
                <div>
                    <button onclick="naruci(${a.id})" style="width:70px; background:green;">NARUČI</button>
                    <button onclick="obrisi(${a.id})" style="width:40px; background:red;">X</button>
                </div>
            </div>`;
        });
        document.getElementById('lista').innerHTML = html;
    });
};

// NOVO: Kreiranje narudžbe (Tabela 3 - Povezivanje)
window.naruci = (artikalId) => {
    const stoId = document.getElementById('odabrani-sto').value;
    const formData = new FormData();
    formData.append('sto_id', stoId);
    formData.append('artikal_id', artikalId);

    fetch('create_narudzba.php', { method: 'POST', body: formData })
        .then(res => res.text())
        .then(msg => alert(msg));
};

// DODAVANJE I BRISANJE (CRUD)
window.dodajArtikal = () => {
    const formData = new FormData();
    formData.append('naziv', document.getElementById('novi-naziv').value);
    formData.append('cijena', document.getElementById('nova-cijena').value);
    fetch('create.php', { method: 'POST', body: formData }).then(() => osvjeziListu());
};

window.obrisi = (id) => {
    const formData = new FormData();
    formData.append('id', id);
    fetch('delete.php', { method: 'POST', body: formData }).then(() => osvjeziListu());
};