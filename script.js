const btnso = document.querySelectorAll(".btn");
 

const btne = document.getElementById("btne");

const content = document.querySelectorAll(".image-card");
 
// btns.addEventListener("click", (e) => {

// console.log(e.target.dataset.filter);

// });
 


btnso.forEach((btns) =>{

btns.addEventListener("click", () =>{

          if (btns.dataset.filter === "all"){
 
                 content.forEach((cont)=>{
                    cont.classList.remove("hide");
                 })

          }
          else if (btns.dataset.filter === "nature") {

                    content.forEach((cont)=>{

                    if(cont.dataset.category === "nature"){
                            
                            cont.classList.remove("hide");  

                    } else {
                             
                              cont.classList.add("hide");
                    }

               })   
          } else {

                    content.forEach((content)=>{

                    if(content.dataset.category === "city"){
                            content.classList.remove("hide");  

                    } else {
                              content.classList.add("hide");
                    }

               })  

          }

 console.log(btns.dataset.filter)

})

})























// console.log(btns);
 
// const card = document.querySelector(".image-card");
 
// btns[0].addEventListener("click", (e) => {

//           console.log(e.target.dataset.filter)

//           if (e.target.dataset.filter === "all"){
//                      card.classList.remove("hide");
//           }

//           console.log("1");
// })
// btns[1].addEventListener("click", (e) => {


//           if (e.target.dataset.filter === "nature"){
                     
                    

//           }

//           console.log(e.target.dataset.filter)
//           console.log("2");
// })
// btns[2].addEventListener("click", (e) => {

//           if (e.target.dataset.filter === "city"){
//                      card.classList.remove("hide");
//           }

// console.log(e.target.dataset.filter)
//           console.log("3");
// })

