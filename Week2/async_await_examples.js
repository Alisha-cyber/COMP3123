//function sayHello(){

//}
//console.log("sayHello()")

//Using async-await
console.log(getPromise(15));

 async function callPromise(){
 await getPromise(15);
console.log("Promise resolved");

}




async function getPromise(a) {
    let myPromise = new Promise((resolve, reject) => {
    if(a > 10){
        const obj = {
            status: true,
            message: `Promise resolved successfully: ${a}`,
            name: "Pritesh",
            age: 24
        }
        resolve(obj);
    } else {
        const error = {
            status: false,
            message: "Promise rejected"
        }
        reject(error);
    }
})
    return myPromise;
}
