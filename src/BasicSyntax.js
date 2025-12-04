export function romanToInteger(str) {
    let result = 0;
    let array_numbers = [];
    /*
    Напишите код, преобразующий число из римской записи в арабскую.
    На вход вы получите строку, ответом должно быть число.
     */
    for (let elem of str) {
        switch (elem) {
            case 'I':
                array_numbers.push(1);
                break;
            case 'V':
                array_numbers.push(5);
                break;
            case 'X':
                array_numbers.push(10);
                break;
            case 'L':
                array_numbers.push(50);
                break;
            case 'C':
                array_numbers.push(100);
                break;
            case 'D':
                array_numbers.push(500);
                break;
            case 'M':
                array_numbers.push(1000);
                break;
        }
    }
    for (let i = array_numbers.length - 1; i >= 0; i--) {
        result += array_numbers[i];
        if (array_numbers[i - 1] < array_numbers[i]) {
            result -= array_numbers[i - 1];
            i--;
        }
    }
    return result;
}
