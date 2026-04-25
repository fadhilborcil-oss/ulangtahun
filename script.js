// Efek love jatuh
function createLove() {
    const heart = document.createElement("span");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 25 + 15 + "px";
    heart.style.opacity = Math.random();

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}
setInterval(createLove, 200);

let text = `Selamat ulang tahun, sayang...

Dari sekian banyak hal yang terjadi di hidupku,
kamu adalah hal terindah yang pernah datang tanpa aku duga.

Aku nggak pernah tahu kalau seseorang bisa
membuat aku merasa se-tenang ini,
sekuat ini,
dan sekaligus selemah ini saat jauh darimu.

Kita mungkin nggak selalu sempurna,
kita pernah marah, pernah diam,
bahkan mungkin pernah hampir menyerah...

Tapi satu hal yang selalu aku yakini,
aku tetap memilih kamu.

Bukan karena semuanya mudah,
tapi karena kamu memang pantas diperjuangkan.

Di hari ulang tahunmu ini,
aku nggak minta banyak...

Aku cuma berharap,
kita tetap berjalan bersama,
melewati semua cerita yang belum kita tulis.

Dan kalau suatu hari nanti
kamu merasa lelah dengan dunia,

tolong ingat satu hal ini...

aku akan selalu jadi tempat kamu pulang ❤️

Selamat ulang tahun,
cinta terbaik dalam hidupku.

I love you, more than words can ever say...`;

let i = 0;

function typing() {
    if(document.getElementById("typing")) {
        if (i < text.length) {
            document.getElementById("typing").innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, 35);
        }
    }
}
typing();
function love() {
    alert("Kalau bisa, aku pengen peluk kamu sekarang... ❤️");
}