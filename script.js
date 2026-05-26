// --- CONFIGURATION SETTINGS ---
const REFRESH_INTERVAL = 5000;       // 5 seconds (adjustable)
let ERROR_REPORTING = "console";    // Toggles between "console" and "alert"

const fonts = ["Qwitcher Grypen", "Tulpen One", "Shadows Into Light"];
let rotating = 0; 

function getRandomQuote() {
    // 1. Initiate the modern Fetch promise
    fetch("random_quotes.php")
        .then(response => {
            // Check if the server responded with a bad status (e.g., 404, 500)
            if (!response.ok) {
                throw new Error(`HTTP Error! Status: ${response.status} (${response.statusText})`);
            }
            return response.text(); // Extract the raw text from the PHP output
        })
        .then(data => {
            const quoteContainer = document.getElementById("result");
            
            // Inject the data and rotate the font family
            quoteContainer.innerHTML = data;
            quoteContainer.style.fontFamily = fonts[rotating];
            rotating = (rotating + 1) % fonts.length; 
            
            // Reset and trigger the CSS fade animation
            quoteContainer.classList.remove("fade-in");
            void quoteContainer.offsetWidth; 
            quoteContainer.classList.add("fade-in"); 
            quoteContainer.style.display = "block";
        })
        .catch(error => {
            // Comprehensive descriptive error handling
            handleError("Quote Fetch Failure Details:\n" + error.message);
        });
}

// --- GLOBAL ERROR HANDLING PLUMBING ---
function handleError(message) {
    if (ERROR_REPORTING === "alert") {
        alert("⚠️ [DEV MODE ALERT]\n" + message);
    } else {
        console.error("❌ [DEV MODE LOG]:", message);
    }
}

// --- INITIAL LOAD & INTERVAL TRIGGER ---
document.addEventListener("DOMContentLoaded", () => {
    getRandomQuote();
    setInterval(getRandomQuote, REFRESH_INTERVAL);
});
