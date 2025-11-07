function sim() {
    alert("Que maravilha 😍 Você aceitou me dar o cuzinho hoje 🥰");
    location.href = "https://youtube.com/watch?v=izGwDsrQ1eQ";
}

function desvia(btn) {
    btn.style.position = 'fixed';
    const simBtn = document.querySelector('button.btn:not([onclick*="desvia"])');
    const btnWidth = btn.offsetWidth;
    const btnHeight = btn.offsetHeight;
    const simRect = simBtn.getBoundingClientRect();
    let tentativa = 0;
    let posOk = false;
    let top, left;
    while (!posOk && tentativa < 200) {
        const maxTop = window.innerHeight - btnHeight;
        const maxLeft = window.innerWidth - btnWidth;
        top = Math.random() * maxTop;
        left = Math.random() * maxLeft;
        // Verifica sobreposição com o SIM
        if (
            left + btnWidth < simRect.left ||
            left > simRect.right ||
            top + btnHeight < simRect.top ||
            top > simRect.bottom
        ) {
            posOk = true;
        }
        tentativa++;
    }
    btn.style.top = top + 'px';
    btn.style.left = left + 'px';
    btn.style.bottom = '';
    btn.style.right = '';
    console.log('opa, desviei...');
}

function geraPosicao(min, max) {
    return (Math.random() * (max - min) + min) + "%";
}
