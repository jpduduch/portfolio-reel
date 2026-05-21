window.onload = main;

function main() {
    portfolio_showReel();
    iterate_hello();
}

// Shows all images at index page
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

// -----
// Handles the Hero text animation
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
    const greeting_settings = {
        'greetings_array': greetings,
        'index': 0,
        'target_element': targetElement
    }
    
    show_greeting(greeting_settings);
}

function show_greeting(settings) {
    // Restarts function once all languages have been used.
    if (settings.index >= settings.greetings_array.length) {
        show_greeting(settings);
        return;
    }

    const sentence_handler = {
        'sentence': settings.greetings_array[settings.index],
        'char_position': 0
    };

    type_phrase(settings, sentence_handler);
}

function type_phrase(settings, sentence_handler) {
    if (sentence_handler.char_position >= sentence_handler.sentence.length) {
        
        // Wait before start deleting written text
        setTimeout(() => {
            delete_phrase(settings, sentence_handler.sentence);
        }, 1500);
        return;
    }

    settings.target_element.innerHTML += sentence_handler.sentence[sentence_handler.char_position];

    setTimeout(() => {
        sentence_handler.char_position += 1;
        type_phrase(settings, sentence_handler);
    }, 100);
}

function delete_phrase(settings, sentence) {
    if (settings.target_element.innerHTML.length === 0) {

        // Wait before start showing next greeting
        setTimeout(() => {
            settings.index += 1;
            show_greeting(settings);
        }, 500);
        return;
    }

    // Slice method with (0, -1): removes a char from a string
    settings.target_element.innerHTML = settings.target_element.innerHTML.slice(0, -1);

    setTimeout(() => {
        delete_phrase(settings, sentence);
    }, 20);
}
