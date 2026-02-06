

let mylead=[]
const inputEl=document.getElementById("input-el")
const inputbtn=document.getElementById("input-btn")

const ulEl=document.getElementById("list-el")


let leadsFromLocalStorage=JSON.parse(localStorage.getItem("mylead")) 
if(leadsFromLocalStorage){
    mylead=leadsFromLocalStorage
    render()
}



inputbtn.addEventListener("click",function(){
 console.log("Button clicked!")
 mylead.push(inputEl.value)
 inputEl.value=""
 localStorage.setItem("mylead",JSON.stringify(mylead))
 render()
})
const deletebtn=document.getElementById("delete-btn")
deletebtn.addEventListener("dblclick",function(){
    localStorage.clear()
    mylead=[]
    render()
})

function render(){
let listitems=""
for(let i=0;i<mylead.length;i++){
    // listitems+="<li><a href='"+mylead[i]+"' target='_blank'>"+mylead[i]+"</a></li>"
    listitems+=`<li>
        <a href='${mylead[i]}' target='_blank'>
            ${mylead[i]}
        </a>
    </li>`
}
ulEl.innerHTML=listitems
}
