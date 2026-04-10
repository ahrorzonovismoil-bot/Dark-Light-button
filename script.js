const light = document.querySelector('.light-btn')
const dark = document.querySelector('.dark-btn')

dark.onclick = function () {
   document.body.classList.add('dark')
   dark.style.background = '#FA9021'
   light.style.background = '#C4B5A5'
}

light.onclick = function () {
   document.body.classList.remove('dark')
   dark.style.background = 'black'
   light.style.background = '#FB982F'

}