
import crypto from "crypto";

const generateCodes = () => {
    const mainString = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let shortCode = "";

    for (let i = 0; i < 7; i++) {
        shortCode += mainString.charAt(
            crypto.randomInt(0, mainString.length)
        );
    }

    return shortCode;
};

console.log(generateCodes());
 export  default generateCodes