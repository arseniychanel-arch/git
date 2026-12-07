// Цикл-лічільник -- відтворюється задану кількість разів 
//      циклова змінна - та, що змінюється с кожним повтором
//      |     
//      |    початкове значення циклової змінної    
//      |    |   циклова умова, доки вона істинна, цикл поторюється         
//      |    |   |       правило зміни (перерахунку) після кожного повторення          
//      |    |   |                    i ++ -збільшення на 1   
//      |    |   |       |            i -- -зменьшення на 1 
//      |    |   |       |            i += 2 збільшення на 2 
//      |    |   |       |            і /= 2 удвічі меньше з кожним повтором                      
//      |    |   |       |                                  
//      |    |   |       |                          
//      |    |   |       |              
//      |    |   |       |              

for(let i = 0; i < 10; i++) {   //  тіло циклу  - блок, що повторюється 
    div1.innerHTML +=             // одне повторення - ітерація 
    "<span>" +                    // += - оператор доповнення, з кожним 
    i +                           // повтором величина div.innerHTML збільшується на відповідний вираз
    "</span>";                    // <span>0<\span><span>1<\span>...
}                                 //
                                  // 




var n = Math.floor( Math.random() * 10 );
console.log(n);


for(let i = 0; i < 10; i++) {
    div2.innerHTML += //"<button>" + i + "</button>";
    `<button onclick="if(${i}==${n})alert('+');else alert('-')">${i}</button>`
}                          

function create() {
    var cnt = Number(input1.value);
    div3.innerHTML = " "
    for(let i = 0; i < cnt; i++) {
        div3.innerHTML += "🍎"
    }
}

function mnoj() {
    var nm = Number(input2.value);
    div4.innerHTML = " "
    for(let i = 0; i < 10; i++)
        div4.innerHTML +=  `${nm} * ${i} = ${nm * i}` + "<br>"
}

function mnoj2() {
    var nm2 = Number(input4.value)
    div5.innerHTML = " "
    nums = " "
    for(let mn = 1; mn < 10; mn++) {
        nums = " "
        for(let i = 1; i < nm2 + 1; i++) {
            nums += i * mn + " "
            console.log(nums)
        }
        div5.innerHTML += `${mn} | ${nums}` + "<br>"
    
    }
    //for(let i = 1; i < 10; i++)
    //    div5.innerHTML += `${i}` + `| ` + `${i * nums}` + "<br>"
}