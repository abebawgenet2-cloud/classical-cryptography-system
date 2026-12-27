
/* SHOW AND HIDE CIPHER DETAILS */

function toggleDetails(id, button) {

    const details = document.getElementById(id);

    if (details.classList.contains("hidden")) {

        details.classList.remove("hidden");
        button.textContent = "Hide Details";

    } else {

        details.classList.add("hidden");
        button.textContent = "View Details";

    }
}


/* SELECT CIPHER AND GO TO ENCRYPTION */

function selectCipher(cipher) {

    document.getElementById("cipherSelect").value = cipher;

    updateKeyField();

    document.getElementById("encrypt").scrollIntoView({
        behavior: "smooth"
    });

}


/* UPDATE KEY FIELD */

function updateKeyField() {

    const cipher = document.getElementById("cipherSelect").value;

    const key = document.getElementById("key");

    if (cipher === "caesar") {

        key.value = "3,5,7";
        key.placeholder = "Fixed shifts: 3, 5, 7";

    } else if (cipher === "rot13") {

        key.value = "13";
        key.placeholder = "Fixed shift: 13";

    } else {

        key.value = "";
        key.placeholder = "Enter encryption keyword";

    }

}


/* CAESAR MULTIPLE SHIFT */

function caesarCipher(text, mode) {

    const shifts = [3, 5, 7];

    let result = "";
    let letterIndex = 0;

    for (let char of text) {

        if (/[a-zA-Z]/.test(char)) {

            let base = char === char.toUpperCase() ? 65 : 97;

            let shift = shifts[letterIndex % shifts.length];

            if (mode === "decrypt") {
                shift = -shift;
            }

            let value = char.charCodeAt(0) - base;

            value = (value + shift + 26) % 26;

            result += String.fromCharCode(value + base);

            letterIndex++;

        } else {

            result += char;

        }

    }

    return result;

}


/* ROT13 */

function rot13Cipher(text) {

    return text.replace(/[a-zA-Z]/g, function(char) {

        let base = char === char.toUpperCase() ? 65 : 97;

        return String.fromCharCode(
            ((char.charCodeAt(0) - base + 13) % 26) + base
        );

    });

}


/* VIGENERE CIPHER */

function vigenereCipher(text, key, mode) {

    key = key.toUpperCase().replace(/[^A-Z]/g, "");

    if (!key) {
        throw new Error("Please enter a valid Vigenere keyword.");
    }

    let result = "";
    let keyIndex = 0;

    for (let char of text) {

        if (/[a-zA-Z]/.test(char)) {

            let base = char === char.toUpperCase() ? 65 : 97;

            let value = char.charCodeAt(0) - base;

            let keyValue = key.charCodeAt(
                keyIndex % key.length
            ) - 65;

            if (mode === "encrypt") {

                value = (value + keyValue) % 26;

            } else {

                value = (value - keyValue + 26) % 26;

            }

            result += String.fromCharCode(value + base);

            keyIndex++;

        } else {

            result += char;

        }

    }

    return result;

}


/* VERNAM CIPHER */

function vernamCipher(text, key, mode) {

    key = key.toUpperCase().replace(/[^A-Z]/g, "");

    const letters = text.replace(/[^A-Z]/gi, "");

    if (key.length !== letters.length) {

        throw new Error(
            "Vernam key must contain exactly as many letters as the message."
        );

    }

    let result = "";
    let keyIndex = 0;

    for (let char of text) {

        if (/[a-zA-Z]/.test(char)) {

            let base = char === char.toUpperCase() ? 65 : 97;

            let value = char.charCodeAt(0) - base;

            let keyValue = key.charCodeAt(keyIndex) - 65;

            if (mode === "encrypt") {

                value = (value + keyValue) % 26;

            } else {

                value = (value - keyValue + 26) % 26;

            }

            result += String.fromCharCode(value + base);

            keyIndex++;

        } else {

            result += char;

        }

    }

    return result;

}


/* ENCRYPT AND DECRYPT */

function processMessage(mode) {

    const cipher = document.getElementById("cipherSelect").value;

    const message = document.getElementById("message").value;

    const key = document.getElementById("key").value;

    const result = document.getElementById("result");

    const status = document.getElementById("status");

    if (!message.trim()) {

        status.textContent = "Please enter your message.";

        result.value = "";

        return;

    }

    try {

        let output = "";

        if (cipher === "caesar") {

            output = caesarCipher(message, mode);

        } else if (cipher === "rot13") {

            output = rot13Cipher(message);

        } else if (cipher === "vigenere") {

            output = vigenereCipher(message, key, mode);

        } else if (cipher === "vernam") {

            output = vernamCipher(message, key, mode);

        }

        result.value = output;

        status.textContent =
            mode === "encrypt"
                ? "Encryption completed successfully!"
                : "Decryption completed successfully!";

    } catch (error) {

        result.value = "";

        status.textContent = error.message;

    }

}


/* GENERATE RANDOM KEY */

function generateRandomKey() {

    const cipher = document.getElementById("cipherSelect").value;

    const message = document.getElementById("message").value;

    const keyField = document.getElementById("key");

    const status = document.getElementById("status");

    if (cipher === "caesar") {

        keyField.value = "3,5,7";

        status.textContent = "Caesar uses fixed shifts 3, 5, and 7.";

        return;

    }

    if (cipher === "rot13") {

        keyField.value = "13";

        status.textContent = "ROT13 uses a fixed shift of 13.";

        return;

    }

    let length = message.replace(/[^a-zA-Z]/g, "").length;

    if (cipher === "vigenere") {

        length = Math.max(8, Math.min(length || 8, 32));

    }

    if (cipher === "vernam" && length === 0) {

        status.textContent =
            "Please enter a message before generating a Vernam key.";

        return;

    }

    let randomKey = "";

    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const randomValues = new Uint32Array(length);

    crypto.getRandomValues(randomValues);

    for (let i = 0; i < length; i++) {

        randomKey += alphabet[randomValues[i] % 26];

    }

    keyField.value = randomKey;

    status.textContent = "Random key generated successfully.";

}


/* CLEAR ALL FIELDS */

function clearFields() {

    document.getElementById("message").value = "";

    document.getElementById("key").value = "";

    document.getElementById("result").value = "";

    document.getElementById("status").textContent = "";

}


/* COPY RESULT */

function copyResult() {

    const result = document.getElementById("result");

    const status = document.getElementById("status");

    if (!result.value) {

        status.textContent = "There is no result to copy.";

        return;

    }

    navigator.clipboard.writeText(result.value)
        .then(function() {

            status.textContent = "Result copied successfully!";

        })
        .catch(function() {

            result.select();

            document.execCommand("copy");

            status.textContent = "Result copied.";

        });

}


/* INITIAL SETUP */

updateKeyField();
