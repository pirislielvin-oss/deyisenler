                                                //deyisenler.3 tip deyisen movcutdur
//1-var;qlobal scopdur.deyerini sonradan deyismek mumkundur
/*
var a=10
var a=20
console.log(a)//20
*/

//2-let
//eyni deyisen daxilinde deyerini deyismek mumkundur
/*
let a=20
let a=40//eror
a=30
console.log(a)//30
*/


//3-const deyismiyen deyer tipidir blok scopdur
/*
const a=30
a=40
console.log(a)//eror
*/


                                                    //scoplar
//1-qlobal scop:her yerden elcatandir
/*
var a=10
function test(){
    console.log(a)
}
test()
*/


//2-funksiya skoplar:yalniz eyni funksiya daxilinde kecerlidir
/*
function test(){
    let a=20
    
}
// console.log(a)//EROR
test()
*/


//3-block skoplar:{}daxilinde kecerlidir
/*
if(true){
    let a=30
    console.log(a)
}
console.log(a)
*/


                                            //deysienlerin yeniden teyin olunmasi

//1-var:var ile deyisenler yeniden teyin oluna biler
/*
var a=10
a=20
console.log(a)

if(true){
    var a=30
    console.log(a)
}
console.log(a)
*/

//let:eyni deyisen daxilinde basqa bir deyisen teyin etmeden deyisiklik etmek mumkundur
/*
let a=30
a=40
console.log(a)//40

if(true){
    let a=10
    console.log(a)//10
}
console.log(a)//40
*/

//cosnt:
/*
const a=20
a=30
console.log(a)//eror
*/

/*
//constda bu formada deyer elave etmek mumkundur
const arr = [1,2,3,4]
arr.push(4)
console.log(arr)
*/
/*
const obj ={name:"Ali"}
obj.name="veli"
console.log(obj)
*/