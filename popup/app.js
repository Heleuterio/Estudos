const button = document.querySelector('button')
const popup = document.querySelector('.popup-wrapper')


button.addEventListener('click' , () => {
    popup.style.display = 'block'

})

popup.addEventListener('click' , Event => {
    const classNameOfClickedElemte = Event.target.classList[0]
    const classNames = ['popup-close', 'popup-wrapper', 'popup-link']
    const shouldClosePopup = classNames.some(classNames => classNames === classNameOfClickedElemte)

    if(shouldClosePopup){
        popup.style.display = 'none'
    }
})