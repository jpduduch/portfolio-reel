window.onload = main;

function main() {
    portfolio_showReel();
    iterate_hello();
}

function portfolio_showReel() {

    const imgReel = document.querySelectorAll('.portfolio-snapshot');
    let index = 1;

    let iterator_ID = setInterval(() => {

        if (index < imgReel.length) {

            imgReel[index - 1].style.display = '';
            imgReel[index].style.display = 'initial';
            index++;

        } else {

            imgReel[index - 1].style.display = '';
            index = 1;

        }

    }, 200)
}


function iterate_hello() {
    const greetings = [
        'Hello, world.',
        'Olá, mundo.',
        'Hola, mundo.',
        'Bonjour, le monde.',
        'Hallo, Welt.',
        'Ciao, Mondo.',
        'Hej, världen.',
        'こんにちは、世界.',
        '你好，世界.',
        'Привет, мир.'
    ];

    const targetElement = document.querySelector('#hello');
    show_greeting(greetings, 0, targetElement);
}

function show_greeting(all_greetings, index, element) {
    // Restarts function once all languages have been used.
    if (index >= all_greetings.length) {
        show_greeting(all_greetings, 0, element);
        return;
    }

    const phrase = all_greetings[index];
    type_phrase(all_greetings, index, element, phrase, 0);
}

function type_phrase(all_greetings, index, element, phrase, char_index) {
    if (char_index >= phrase.length) {
        // Wait before start deleting written text
        setTimeout(() => {
            delete_phrase(all_greetings, index, element, phrase);
        }, 1500);
        return;
    }

    element.innerHTML += phrase[char_index];

    setTimeout(() => {
        type_phrase(all_greetings, index, element, phrase, char_index + 1);
    }, 100);
}

function delete_phrase(all_greetings, index, element, phrase) {
    if (element.innerHTML.length === 0) {
        // Wait before start showing next greeting
        setTimeout(() => {
            show_greeting(all_greetings, index + 1, element);
        }, 500);
        return;
    }

    element.innerHTML = element.innerHTML.slice(0, -1);

    setTimeout(() => {
        delete_phrase(all_greetings, index, element, phrase);
    }, 20);
}
