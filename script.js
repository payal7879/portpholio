// Function for the Typing Text Effect on the Home Screen

const roles = ["Web Developer", "Front-End Enthusiast", "Problem Solver", "Python Programmer"];
const typingTextElement = document.querySelector('.typing-text');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentRole = roles[roleIndex];
    let displayText = currentRole;

    if (isDeleting) {
        // Deleting effect
        displayText = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Typing effect
        displayText = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    typingTextElement.textContent = displayText;

    let typingSpeed = isDeleting ? 50 : 150;

    if (!isDeleting && charIndex === currentRole.length) {
        // Pause at the end of the word before deleting
        typingSpeed = 2000; 
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        // Start typing the next word
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    setTimeout(type, typingSpeed);
}

// Start the typing effect when the page loads
document.addEventListener('DOMContentLoaded', (event) => {
    type();
});


// Smooth Scrolling for Navigation Links

document.querySelectorAll('.navbar a, .btn, .footer-iconTop a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Check if the link is an internal section link (starts with '#')
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Scroll smoothly to the target section
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});
// --- Chatbot Logic ---

const chatIcon = document.getElementById('chat-icon');
const chatWindow = document.getElementById('chat-window');
const closeChat = document.querySelector('.close-chat');
const chatBody = document.getElementById('chat-body');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// 1. Toggle Chat Window
chatIcon.addEventListener('click', () => {
    chatWindow.style.display = (chatWindow.style.display === 'flex') ? 'none' : 'flex';
});

closeChat.addEventListener('click', () => {
    chatWindow.style.display = 'none';
});

// 2. Add Message to Chat Body
function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
    messageDiv.textContent = text;
    chatBody.appendChild(messageDiv);
    
    // Scroll to the bottom
    chatBody.scrollTop = chatBody.scrollHeight;
}

// 3. Simple Bot Response Logic (The Core AI!)
function getBotResponse(userText) {
    const text = userText.toLowerCase().trim();

    // Responses based on common portfolio questions
    if (text.includes("skill") || text.includes("language") || text.includes("kya aata")) {
        return "I am skilled in **HTML, CSS (Flexbox/Grid), JavaScript (DOM Manipulation)**, and the **Python** language for data handling/scripting.";
    } else if (text.includes("service") || text.includes("offer") || text.includes("kya karte ho")) {
        return "I offer Responsive Web Design, Dynamic Front-End Development (JS), and Python Scripting for project logic.";
    } else if (text.includes("case study") || text.includes("project")) {
        return "My key case studies are: **BurgerJii Cafe Interface**, **Shiva Furniture Showcase**, and **Real Bookstore Catalog Prototype**. You can find details in the Portfolio section.";
    } else if (text.includes("contact") || text.includes("email")) {
        return "You can reach out via the Contact section below, or connect on LinkedIn/GitHub (links are at the top).";
    } else if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
        return "Hello there! How can I assist you with [Your Name]'s portfolio?";
    } else {
        return "I am only programmed to answer basic questions about this portfolio (skills, services, projects). Please try a specific question!";
    }
}

// 4. Send Message Handler
function sendMessage() {
    const userText = userInput.value.trim();
    if (userText === "") return;

    addMessage(userText, true);
    userInput.value = '';

    // Simulate bot thinking time
    setTimeout(() => {
        const botResponse = getBotResponse(userText);
        addMessage(botResponse, false);
    }, 1000); // 1 second delay
}

// Event Listeners for sending message
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});