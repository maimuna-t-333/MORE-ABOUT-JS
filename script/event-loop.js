function a1(){
    b1()
    console.log('a');
}

function b1(){
    c()
    console.log('b');
}

console.log('hello');

setTimeout(()=>{
    console.log('ami setTimeOut')
},3000);

setTimeout(()=>{
    console.log('ami setTimeOut2')
},3000);

function c(){
    d()
    console.log('c');
}

function d(){
    e()
    console.log('d');
}

function e(){
    console.log('e');
}

a1()