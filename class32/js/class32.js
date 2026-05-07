let name=document.querySelector(".name");

let caption=document.querySelector(".caption");

let postBtn=document.querySelector(".postBtn");

let allPost=document.querySelector(".allPost");

let arr=[];

postBtn.addEventListener("click", ()=>{
    console.log("clicked");
    arr.push({
        name: name.value,
        caption: caption.value

    });
    allPost.innerHTML="";
    display();
    name.value="";
    caption.value="";

})

function display(){

  

arr.map(item=>{
allPost.innerHTML+=`<div class="card" style="width: 18rem;">
  
  <div class="card-body">
    <h5 class="card-title">${item.name}</h5>
    <p class="card-text">${item.caption}</p>
    <button  class="btn btn-primary">Edit</button>
    <button  class="btn btn-danger">Delete</button>
  </div>
</div>`
})

}


