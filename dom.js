//DOM-Document object model

//used to create new element
//to update the style
//to change the content
//to delete the element

//to access the selectors from HTML document
//document.getElementById('id selector')
//document.getElementByClassName('class name')
//document.querySelector('.class',#id,element,group')
//document.queryselectorAll('multiple elements with same selector')


//let button=document.querySelector('.button')
//let heading=document.getElementById('heading')
let inputfeild =document.getElementById('inputfeild')
let addbtn=document.getElementById('addbtn')
let listcontainer=document.getElementById('listcontainer')

//button.addEventListener('click',function()
/*{
    alert("this is alert");
    heading.textContent="modified text";
    heading.style.color="red";
    heading.style.backgroundColor="pink";
    document.body.style.backgroundColor="pink";
    
});*/


/*addbtn.addEventListener('dblclick',function(){

    if(inputfeild.value.trim() === ""){
     alert("please enter task");
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=inputfeild.value;
        listcontainer.appendChild(li);
        console.log(li);
    }
});*/
addbtn.addEventListener('click', function () {

    if (inputfeild.value.trim() === "") {
        alert("Please enter task");
    }
    else {
        let li = document.createElement("li");
        li.textContent = inputfeild.value;

        // Remove button
        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener('click', function () {
            li.remove();
        });

        li.appendChild(removeBtn);
        listcontainer.appendChild(li);

        inputfeild.value = "";
    }
});


