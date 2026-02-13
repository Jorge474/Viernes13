/* ✨ PARTÍCULAS */

for(let i=0;i<25;i++){
    let p = document.createElement("div");
    p.className = "particle";

    p.style.left = Math.random()*100 + "vw";
    p.style.animationDuration = (6 + Math.random()*6) + "s";
    p.style.animationDelay = Math.random()*5 + "s";

    document.body.appendChild(p);
}

/* ❤️ CORAZONES */

for(let i=0;i<12;i++){
    let h = document.createElement("div");
    h.className = "heart";
    h.innerHTML = "❤";

    h.style.left = Math.random()*100 + "vw";
    h.style.animationDuration = (8 + Math.random()*6) + "s";
    h.style.animationDelay = Math.random()*5 + "s";

    document.body.appendChild(h);
}
