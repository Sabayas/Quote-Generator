let btn = document.getElementById("new-qoute");
let person = document.querySelector('.person')

let qoute = document.querySelector('.qoute')


const quotes =[
    {
        "quote": "The only way to do great work is to love what you do.",
        "person": "Steve Jobs"
    },
    {
        "quote": "Success is not the key to happiness. Happiness is the key to success.",
        "person": "Albert Schweitzer"
    },
    {
        "quote": "Believe you can and you're halfway there.",
        "person": "Theodore Roosevelt"
    },
    {
        "quote": "Your time is limited, so don't waste it living someone else's life.",
        "person": "Steve Jobs"
    },
    {
        "quote": "The best way to predict the future is to invent it.",
        "person": "Alan Kay"
    }
];

btn.addEventListener('click', function(){
   
    let random = Math.floor(Math.random()* quotes.length);

    qoute.innerText = quotes[random].quote;
    person.innerText = quotes[random].person;
});