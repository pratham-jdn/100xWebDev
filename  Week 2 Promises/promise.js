/*function waitFor3s(resolve){
    setTimeout(resolve,9000)
}

function setTimeoutPromisified(){
    return new Promise(waitFor3s);
}

function main(){
    console.log("main is called")
}

setTimeoutPromisified().then(main);*/

function random(){

}

let p = new Promise(random);
console.log(p);