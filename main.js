const buttonTab = document.querySelector('.button__tab');
const textEl = document.querySelector('.content')

buttonTab.addEventListener('click',()=>{
    buttonTab.classList.toggle('button__tab--active')
    textEl.classList.toggle('content--active')
    buttonTab.blur()
})

document.addEventListener('keydown',(e)=>{
    if(e.key === 'Tab' && e.code === 'Tab'){
        buttonTab.blur();
    }
})
