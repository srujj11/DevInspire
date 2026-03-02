const quotes = [

{
quote: "Talk is cheap. Show me the code.",
author: "Linus Torvalds"
},

{
quote: "Programs must be written for people to read.",
author: "Harold Abelson"
},

{
quote: "The most disastrous thing you can learn is your first programming language.",
author: "Alan Kay"
},

{
quote: "Simplicity is the soul of efficiency.",
author: "Austin Freeman"
}

];
function generateQuote(){

let randomNumber = Math.floor(Math.random() * quotes.length);

document.getElementById("quote").innerText =
quotes[randomNumber].quote;

document.getElementById("author").innerText =
"- " + quotes[randomNumber].author;

}
function saveFavorite(){

let quote = document.getElementById("quote").innerText;

localStorage.setItem("favoriteQuote", quote);

alert("Quote Saved!");

}
function toggleTheme(){
document.body.classList.toggle("light");
}