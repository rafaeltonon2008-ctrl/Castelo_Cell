// Scroll Header

window.addEventListener('scroll', () => {

    const header = document.querySelector('header');

    if(window.scrollY > 50){
        header.style.background = '#05080cf1';
    } else{
        header.style.background = '#0d1117';
    }

});