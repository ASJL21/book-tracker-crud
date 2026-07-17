const mybook = document.getElementById("bookinput");
const myauthor = document.getElementById("authorinput");
const mypage = document.getElementById("pageinput");
const myStatus = document.getElementById("Status");
const addbtn = document.getElementById("addbtn");
const displaydiv = document.getElementById("displaydiv");

const STATUS_OPTIONS = ["Want to read", "Currently reading", "Finished", "Dropped"];

addbtn.addEventListener("click", function crudprogram() {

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

    
    function createField(labelText, value, inputClass) {
        const label = document.createElement("span");
        label.textContent = labelText;
        label.classList.add("field-label");
        newdiv.appendChild(label);

        const input = document.createElement("input");
        input.type = "text";
        input.value = value;
        input.setAttribute("readonly", "readonly");
        input.classList.add(inputClass);
        newdiv.appendChild(input);

        return input;
    }

    const bookname   = createField("Book title: ", bookvalue, "book");
    const authorname = createField("Author: ", authorvalue, "note-box");
    const pages      = createField("Pages: ", pagevalue, "pages");

    // STATUS — dropdown instead of free text
    const statusLabel = document.createElement("span");
    statusLabel.textContent = "Status: ";
    statusLabel.classList.add("field-label");
    newdiv.appendChild(statusLabel);

    const status = document.createElement("select");
    status.classList.add("status");
    STATUS_OPTIONS.forEach(function (opt) {
        const option = document.createElement("option");
        option.value = opt;
        option.textContent = opt;
        if (opt === statusvalue) option.selected = true;
        status.appendChild(option);
    });
    status.disabled = true; 
    newdiv.appendChild(status);

    // CRUD buttons
    const editbtn = document.createElement("button");
    editbtn.innerHTML = "Edit";
    editbtn.classList.add("edit-btn");
    newdiv.appendChild(editbtn);

    editbtn.addEventListener("click", function () {
        bookname.removeAttribute("readonly");
        authorname.removeAttribute("readonly");
        pages.removeAttribute("readonly");
        status.disabled = false;
    });

    const savebtn = document.createElement("button");
    savebtn.innerHTML = "save";
    savebtn.classList.add("save-btn");
    newdiv.appendChild(savebtn);

    savebtn.addEventListener("click", function () {
        bookname.setAttribute("readonly", "readonly");
        authorname.setAttribute("readonly", "readonly");
        pages.setAttribute("readonly", "readonly");
        status.disabled = true;
    });

    const deletebtn = document.createElement("button");
    deletebtn.innerHTML = "Delete";
    deletebtn.classList.add("delete-btn");
    newdiv.appendChild(deletebtn);

    deletebtn.addEventListener("click", function () {
        displaydiv.removeChild(newdiv);
    });

    mybook.value = "";
    myauthor.value = "";
    mypage.value = "";
    myStatus.value = "Want to read";
});