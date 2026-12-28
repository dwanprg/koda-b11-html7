const display = document.querySelector('#display')
const list = [...document.querySelectorAll('.btn')]
const t = document.getElementById('t')
console.log(t)
list.forEach((button) => {
  button.addEventListener('click', () => {
    const label = button.textContent.trim()
    if (button.classList.contains('equal')) {
      try {
        const percent = display.textContent.replace('%', '/100')
        display.textContent = eval(percent)
      } catch {
        display.textContent = 'error'
      }
    } else if (label === 'AC') {
      display.textContent = '0'
    } else if (label === '⌫') {
      display.textContent = display.textContent.length > 1 ? display.textContent.slice(0, -1) : '0'
    } else if (label == '±') {
      if (display.textContent !== '0') {
        display.textContent = display.textContent.startsWith('-') ? display.textContent.slice(1) : '-' + display.textContent
      }
    } else {
      let calc = label
      if (label === '÷') calc = '/'
      if (label === '×') calc = '*'
      if (label === '-') calc = '-'
      display.textContent = display.textContent === '0' ? calc : display.textContent + calc
    }
  })
})
