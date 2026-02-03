{
    for (i = 1; i <= 10; ++i) {
        console.log(i);
    }
}

{
    let i = 10
    while (i >= 1) {
        console.log(i);
        --i
    }
}
{
    for (i = 1; i <= 20; i++) {
        if (i % 2 == 0) {
            console.log(i);
        }
    }
}

{
    let i = 1
    while (i <= 15) {
        if (i % 2 === 1) {
            console.log(i);
        }
        ++i
    }
}
{
    let i = 5
    while (i <= 50) {
        console.log(i);
        i += 5
    }
}

{
    let sum = 1
    let i = 1
    while (i <= 100) {
        sum = sum + i
        i++
    }
    console.log(sum)

}
{
    let value = 1
    for (i = 1; i <= 100; i++) {
        value = value + i
    }
    console.log(value);
}
{
    for (i = 1; i <= 50; i++) {
        if (i % 3 === 0) {
            console.log(i);
        }
    }
}
{
    let num = prompt('give us number')
    for (i = 1; i <= num; i++) {
        if (i % 2 === 0) {
            console.log(`${i} is even`);
        }
        else {
            console.log(`${i} is odd`);
        }
    }
}

{
    let numbers = 0
    for (i = 1; i <= 100; i++) {
        if (i % 3 == 0 && i % 5 == 0) {
            console.log(i);
        }
    }
}



for(i = 1; i <= 100; i++) {
     console.log(i);
    if( i % 7 === 0) {
       break;
    }

  
    
}

for(i = 1; i <= 20; i++){
   if(i % 3 === 0) {
    continue
   }
   console.log(i);

   
}
let odd = 0
for(i = 1; i <= 100;i++){
    if(i % 2 === 1){
        console.log(i);
        odd += 1
    }
    if(odd == 5) {
        break
    }

}
