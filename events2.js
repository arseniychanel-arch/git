/* життєвий цикл - послідовність етапів, що їх проходить програма протягом роботи:
від початку (старту) до завершення.
Формування сторінкі у браузері проходить декілька етапів:
завантаження, виконання Html, побудова предоставлення(розрахунок координат всіх елементів)
Особливість ще й у тому, що скрипти виконуються у тому порядку, в якому вони зазначені в HTML.
Зокрема, якщо скрипт  знаходиться ДО того, як інший елемент прогрузиться то для скрипта його не їснує


*/
document.addEventListener(`DOMContentLoaded`, function() {
    movegates();
    
});
let gatesleft = 450;
let gatesVelocity = 10;


function movegates() {
    gatesleft += gatesVelocity;
    if ( gatesleft >= 890 || gatesleft <= 10 ) {
        gatesVelocity = -gatesVelocity
    }
    const gate = document.getElementById("gates");
    if(!gate) {
        alert(`id - gates not found`);
        return;
    }
    gate.style[`margin-left`] = gatesleft + 'px';
    setTimeout(movegates, 100);
}

document.addEventListener('keydown', function(e) {
    if(e.keyCode == 32) {
        if(balltop == 400) {
           moveball(); 
        }
    }
    else if(e.keyCode == 13) {
        if(balltop == 400) {
            ballVelocity = 4;
            moveball();
        }
    }
        
})


let balltop = 400;
let ballVelocity = 2;

function moveball() {
    balltop -= ballVelocity
    if(balltop < 0) {
        if(gatesleft >= 380 && gatesleft <= 540) {
            alert('gol!')
        }
        else
            alert('ne gol')
    }
    else {
        const ball = document.getElementById("ball");
        if (!ball) {
            alert("id ball  not found");
            return;
        }
        ball.style['margin-top'] = balltop + 'px';
        setTimeout(moveball, 20);
    }
}
