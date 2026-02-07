// let register = document.querySelector(".ru");

// register.addEventListener("click", (e) => {
//     e.preventDefault(); // <a> ning default harakatini to‘xtatadi
//     window.location.href = "./translet.html";
// });


document.getElementById('uzLink').addEventListener('click', function(event) {
    event.preventDefault(); 
    if (window.location.pathname !== '/index.html') {
        window.location.href = 'index.html';
    }
});


document.getElementById('ruLink').addEventListener('click', function(event) {
    event.preventDefault(); 
    if (window.location.pathname !== '/translet.html') {
        window.location.href = 'translet.html';
    }
});


