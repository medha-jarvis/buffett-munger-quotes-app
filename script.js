const quotes = [
    {
        text: "The big money is not in the buying or the selling, but in the waiting.",
        author: "Charlie Munger"
    },
    {
        text: "Our favorite holding period is forever.",
        author: "Warren Buffett"
    },
    {
        text: "It's far better to buy a wonderful company at a fair price than a fair company at a wonderful price.",
        author: "Charlie Munger"
    },
    {
        text: "Price is what you pay. Value is what you get.",
        author: "Warren Buffett"
    },
    {
        text: "The first rule of compounding is to never interrupt it unnecessarily.",
        author: "Charlie Munger"
    },
    {
        text: "Understanding both the power of compound interest and the difficulty of getting it is the heart and soul of understanding a lot of things.",
        author: "Charlie Munger"
    },
    {
        text: "The key is to know what you're doing and to be able to stand the test of time.",
        author: "Warren Buffett"
    },
    {
        text: "It takes 20 years to build a reputation and five minutes to ruin it.",
        author: "Warren Buffett"
    },
    {
        text: "The best way to get what you want in life is to deserve what you want.",
        author: "Charlie Munger"
    },
    {
        text: "It's not whether you're right or wrong that's important, it's how much money you make when you're right and how much you lose when you're wrong.",
        author: "George Soros" 
        // Adding a non-Buffett/Munger quote for variety/testing, can be removed if strictly only BB
    }
];

const quoteTextElement = document.getElementById('quoteText');
const quoteAuthorElement = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIndex];
    quoteTextElement.textContent = selectedQuote.text;
    quoteAuthorElement.textContent = `- ${selectedQuote.author}`;
}

newQuoteBtn.addEventListener('click', getRandomQuote);

// Load a random quote when the page loads
getRandomQuote();
