const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const generatePasswords = document.getElementById('generate-btn')
const passwordOne = document.getElementById('pw1');
const passwordTwo = document.getElementById('pw2');
const selectPassword = document.getElementById('select-btn')

generatePasswords.addEventListener('click', function() {
    const password1 = generateRandomPassword();
    const password2 = generateRandomPassword();
    passwordOne.textContent = password1;
    passwordTwo.textContent = password2;
})

// set up copy-on-click for password one
passwordOne.addEventListener('click', function() {
    navigator.clipboard.writeText(passwordOne.textContent);
})

// set up copy-on-click for password two
passwordTwo.addEventListener('click', function() {
    navigator.clipboard.writeText(passwordTwo.textContent);
})

function getRandomCharacter() {
    let randomChar = Math.floor(Math.random() * characters.length)
    return characters[randomChar]
}

function generateRandomPassword() {
    const passwordLength = parseInt(document.getElementById('slider').value);
    let randomPassword = ""
    for (let i=0; i < passwordLength; i++) {
        randomPassword += getRandomCharacter()
    }
    passwordOne.style.backgroundColor = "#ede3f5";
    passwordTwo.style.backgroundColor = "#ede3f5";
    passwordOne.removeAttribute('title');
    passwordTwo.removeAttribute('title');
    return randomPassword
}

const generatedPasswordOne = generateRandomPassword()

console.log("Here is a random password: ", generatedPasswordOne)

selectPassword.addEventListener('click', function() {
    // Check if the passwords have been generated
    if (!passwordOne.textContent || !passwordTwo.textContent) {
        console.log("Generate passwords first!");
        return;
    }
    
    // Randomly select one of the two passwords
     const randomChoice = Math.floor(Math.random() * 2);
     const selectedPasswordElement = randomChoice === 0 ? passwordOne : passwordTwo;
        // if randomChoice equals 0, use passwordOne. Otherwise, use passwordTwo
     const selectedPassword = selectedPasswordElement.textContent;   
     
     //Reset both password boxes to default style
     passwordOne.style.backgroundColor = "#ede3f5";
     passwordTwo.style.backgroundColor = "#ede3f5";
     passwordOne.removeAttribute('title');
     passwordTwo.removeAttribute('title');
     
     // Highlight the selected password box
     selectedPasswordElement.style.backgroundColor = "#90EE90";
     
     // Copy to clipboard
     navigator.clipboard.writeText(selectedPassword)
     
     // Add tooltip that says "Copied"
     selectedPasswordElement.setAttribute('title', 'Copied');
     
     // Remove the tooltip after 1 second
     setTimeout(() => {
        selectedPasswordElement.removeAttribute('title');
     }, 3000);
})