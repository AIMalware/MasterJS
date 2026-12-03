// 
// var is function-scoped.
// var is not block-scoped.
// var allows redeclaration.
// var allows reassignment.
// var is hoisted and initialized with undefined.

var a;
console.log(a)//hoisting
// 4. Hoisting (Very Important ⭐)
// Hoisting means JavaScript processes variable declarations before executing the code.

var a=10;
a="yashwanth"//reassignment
console.log(a)
var a=20 //redeclaration
console.log(a)

// function scoped

function printA(){
    let bro=true;

    if(bro){
        var x=70
    }
    console.log(x)
}
printA()

// var ignores the block if else for  it is function scoped
