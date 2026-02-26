const input = document.getElementById('textInput');
const output = document.getElementById('output');

input.addEventListener('input', function() {
    const transformed = this.value.replace(/ /g, '_');
    output.textContent = transformed;
});