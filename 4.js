function countVowels(str) {
    const vowels = 'аеёиоуыэюяАЕЁИОУЫЭЮЯaeiouAEIOU';
    const result = {};

    for (let char of str) {
        if (vowels.includes(char)) {
            result[char] = (result[char] || 0) + 1;
        }
    }

    return result;
}

const text = 'Hello, мир!';
console.log(countVowels(text));