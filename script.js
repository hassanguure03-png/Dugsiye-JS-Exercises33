 function changeContent() {
            const header = document.querySelector("#header");
            const paragraph = document.querySelector("#paragraph");

            
            header.textContent = "Welcome to the DOM!";
    
            paragraph.innerHTML = "This content has been <strong>updated</strong>.";
        }