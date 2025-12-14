/**
 * Події клавіатури
 * keydown - натискання на клавішу
 * keyup - відпускання клавіши
 */

/*
document.addEventListener('keydown', (event) => {
    console.log('keydown event:', event)
})

document.addEventListener('keyup', (event) => {
    console.log('keyup event:', event)
})*/

/*
document.addEventListener('keydown', (event) => {
    const { code, metaKey} = event
    /!*console.log(event)*!/
    /!**
    *    Обробка натискання на 'PageDown'
     *!/

    if (
        code === "ArrowDown" && metakey || // macOS
        code === "Numpad3" || // Windows and oth.
        code === "PageDown"
    ) {
        event.preventDefault()
        console.log("Натискання на PageDown відміненно!")
    }

    /!**
    * Обробка натискання на 'TAB'
    * *!/
    if (code === "Tab") {
        event.preventDefault()
        console.log("Натискання на Tab відміненно!")
    }
})*/

    /*
    Відмінна вводу чисел
    */
/*
document.addEventListener('keydown', (event) => {
    if (/\d/.test(event.key)) {
        event.preventDefault()
        console.log("Відмінна вводу чисел:", event.key)
    }
})*/
/*
document.addEventListener('keydown', (event) => {
    //if (event.target.matches('#name')) {
    if (event.target.matches('input')) {
        const anyDigitRegExp = /\d/
        if (anyDigitRegExp.test(event.key)) {
            event.preventDefault()
            console.log("Відмінна вводу чисел:", event.key)
        }
    }
})*/
/*
document.addEventListener('keydown', (event) => {

    if (!event.target.matches('input')) {
        return
    }
    const anyDigitRegExp = /\d/

    if (anyDigitRegExp.test(event.key)) {
        event.preventDefault()
        console.log("Відмінна вводу чисел:", event.key)
    }

})*/


    /*
        Подія 'input'
    */
/*
const inputElement = document.querySelector('input')
const nameOutputElement = document.querySelector('.name-output')

inputElement.addEventListener('input', (event) => {
    nameOutputElement.textContent = inputElement.value
})*/

        /*
            Подія 'change'
        */
const inputElement = document.querySelector('input')
const errorMessageElement = document.querySelector('#error-message')

inputElement.addEventListener('change', (event) => {
    const isInvalid = inputElement.value.length < 5

    inputElement.classList.toggle('is-invalid', isInvalid)
    errorMessageElement.textContent = isInvalid
        ? 'Мінімальна довжина - 5 символів'
        : ''
})