<?php
// 1. Array of quotes (Real-world simulation of a database response)
$quotes = [
    "Be yourself; everyone else is already taken. — Oscar Wilde",
    "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe. — Albert Einstein",
    "In three words I can sum up everything I've learned about life: it goes on. — Robert Frost",
    "The only way to do great work is to love what you do. — Steve Jobs",
    "Life is what happens when you're busy making other plans. — John Lennon"
];

// 2. Safely grab a random index key from the array
$randomIndex = array_rand($quotes);

// 3. Set standard text content header (Excellent professional habit)
header("Content-Type: text/plain; charset=UTF-8");

// 4. Output the raw payload directly back to the JavaScript fetch requester
echo $quotes[$randomIndex];
?>
