


var x ="hello @world hello hello mohamed"

// var y =x.length
var y =x.indexOf(".com",2)
// var y=x.lastIndexOf("l",5)
// ال argument بيبدء يسيرش من اول 5
// z=x.indexOf("w")
// var y =x.slice(z,z+4)
// var y =x.slice(-13,-7)
// y=x.substring(0,5)
// مش بتاخد قيم بالسالب وال slice احسن منها
// y=x.toUpperCase()
// y=x.toLowerCase()
//  var y=x.toUpperCase()
//  var z=y.indexOf("W")
// var y=x.trim()
// var y=x.charAt(4)
// var y=x.replace(/Hello/ig,"hi")
console.log(y);

function validateData(){
    var user =document.getElementById("username").value
    var email =document.getElementById("email").value
    var pass =document.getElementById("password").value
    var confirm =document.getElementById("confirm").value
    var result =document.getElementById("result")
    var submit=document.getElementById("submit")

    result.setAttribute("class","alert alert-danger text-center")
    submit.setAttribute("class","btn btn-danger btn-block")

    if(user=="" &&email==""&&pass==""&&confirm==""){
        result.innerHTML="please enter valid"
        return false
    }else if(user.length<5 || user.length>15){
        result.innerHTML="Enter 5-15 charcter is name"
        return false
    }
    else if(email.indexOf("@",3)==-1 || email.indexOf(".com",5)==-1){
        result.innerHTML=" Enter valid email "
         return false
    }
    else if(pass.length<8 || confirm.length<8){
        result.innerHTML="Enter 8 or more charcter in [password]"
        return false
    }else if(confirm != pass){
        result.innerHTML="pass not equal confirm"
        return false
    }else{
        return true
    
}

}
