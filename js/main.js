// var x = (document.all);



// var x = document.querySelector(".demo:nth-of-type(3)") ;

// x.style.color = "red"


// function getdata(){
//    var x = document.querySelector("#user").getAttribute("placeholder");
// document.querySelector("#email").setAttribute("placeholder",x); 
// }


// document.querySelector("#demo").addEventListener("click",getdata);


// function getdata(event){
//     console.log(event.target)
// }


// var newElement = document.createElement("h4");
// newElement.innerHTML = ("hello world");
// newElement.className = ("mohamed");
// newElement.id = ("ali");
// document.body.append(newElement);






document.querySelectorAll("button").forEach(function(item){
    item.onclick =function(){
        document.querySelector("#demo").style.color=item.dataset.color;
        document.querySelector("#demo").style.textAlign=item.dataset.align;
    }
})































