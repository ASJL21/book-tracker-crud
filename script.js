const mybook = document.getElementById("bookinput");
const myauthor = document.getElementById("authorinput");
const mypage = document.getElementById("pageinput");
const myStatus = document.getElementById("Status");
const addbtn = document.getElementById("addbtn");
const displaydiv = document.getElementById("displaydiv");


addbtn.addEventListener("click" , function crudprogram(){

    //GET ALL INPUT VALUES 
    const bookvalue = mybook.value; 
    const authorvalue = myauthor.value;
    const pagevalue = mypage.value;
    const statusvalue = myStatus.value;

    if (bookvalue === "" || authorvalue === "" || pagevalue === "") {
        alert("Please fill in all the fields before adding a book.");
        return;
    }

    const newdiv = document.createElement("div");
    displaydiv.appendChild(newdiv);
    newdiv.classList.add("book-card");

    // CREATE CARD ELEMENTS

    const bookname = document.createElement("input");
    bookname.value = "Book title:" + bookvalue;
    bookname.setAttribute("readonly", "readonly");
    bookname.classList.add("book");
    newdiv.appendChild(bookname);


    const authorname = document.createElement("input");
    authorname.value = "Author:" + authorvalue;
    authorname.setAttribute("readonly", "readonly");
    authorname.classList.add("note-box");
    newdiv.appendChild(authorname);



    const pages = document.createElement("input");
    pages.value = "Pages:" + pagevalue;
    pages.setAttribute("readonly", "readonly");
    pages.classList.add("pages");
    newdiv.appendChild(pages);



    const status = document.createElement("input");
    status.value = "Status:" + statusvalue;
    status.setAttribute("readonly", "readonly"); 
    newdiv.appendChild(status);
    status.classList.add("status") 


    


    // CRUD buttons 

    const editbtn = document.createElement("button");
    editbtn.innerHTML = "Edit";
    editbtn.classList.add("edit-btn"); // for css styling
    newdiv.appendChild(editbtn);

    editbtn.addEventListener("click", function() {
        bookname.removeAttribute("readonly");
        authorname.removeAttribute("readonly");
        pages.removeAttribute("readonly");
        status.removeAttribute("readonly"); 
    });  


    


    const savebtn = document.createElement("button");
    savebtn.innerHTML ="save";
    savebtn.classList.add("save-btn"); // for css styling
    newdiv.appendChild(savebtn);

    savebtn.addEventListener("click", function() {

        bookname.setAttribute("readonly", "readonly");
        authorname.setAttribute("readonly", "readonly");
        pages.setAttribute("readonly", "readonly");
        status.setAttribute("readonly", "readonly");

    });

    const deletebtn = document.createElement("button");
    deletebtn.innerHTML = "Delete";  
    deletebtn.classList.add("delete-btn"); // for css styling
    newdiv.appendChild(deletebtn);

    deletebtn.addEventListener("click" , function() {
     
     displaydiv.removeChild(newdiv);
    }); 

    mybook.value = ""; 
    myauthor.value = "";
    mypage.value = "";
    myStatus.value = "Want to read";

   
   
    

})