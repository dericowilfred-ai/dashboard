document.addEventListener('DOMContentLoaded', () => {
    const textElement = document.getElementById('typing-text');
    const profession = "Network Security Engineering";
    let index = 0;

    function typeEffect() {
        if (index < profession.length) {
            textElement.textContent += profession.charAt(index);
            index++;
            setTimeout(typeEffect, 100);
        }
    }

    if (textElement) {
        textElement.textContent = "";
        typeEffect();
    }
});