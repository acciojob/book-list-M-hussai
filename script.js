//your JS code here. If required.
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const isbnInput = document.getElementById("isbn");
const button = document.getElementById("submit");
const ans = document.getElementById("ans");
const table=document.getElementById("book-list");
// let table=document.createElement("table")
//     table.setAttribute("style","width:100%;")
//     let main=document.createElement("tr")
//     // main.style.backgroundColor="white"
   
    
// main.innerHTML=`<td><b>Title</td><td><b>Author</td><td><b>ISBN#</td><td></b></td>`
//  main.setAttribute("style","-bottom:2px solid;")
// table.append(main)
//     ans.append(table)
// // const btn=document.getElementById("btn")
// const title=document.getElementById("tit")
button.addEventListener("click",() => {
    const res1=titleInput.value
    const res2=authorInput.value
    const res3=isbnInput.value
//     let table=document.createElement("table")
//     table.setAttribute("style","width:100%;")
//     let main=document.createElement("tr")
//     main.style.backgroundColor="white"
    
// main.innerHTML=`<td>Title</td><td>Author</td><td>ISBN</td><td></td>`
    let box=document.createElement("tr")
    box.setAttribute("style","background-color:lightgrey;")
    box.innerHTML=`<td>${res1}<td>${res2}<td>${res3}`
    let btn2=document.createElement("button")
	    btn2.classList.add("delete")
    btn2.textContent="X"
    btn2.setAttribute("style","background-color:red;color:white;")
box.append(btn2)
    table.append(box)
    // ans.append(table)
console.log(box)
    btn2.addEventListener("click",()=>{
        box.remove()
    })



    
    // ans.textContent=res
})

