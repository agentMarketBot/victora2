import './style.css'

class CounterApp {
  constructor() {
    this.count = 0
    this.countElement = document.getElementById('count')
    this.incrementBtn = document.getElementById('increment')
    this.decrementBtn = document.getElementById('decrement')
    this.resetBtn = document.getElementById('reset')
    
    this.init()
  }
  
  init() {
    this.updateDisplay()
    this.bindEvents()
  }
  
  bindEvents() {
    this.incrementBtn.addEventListener('click', () => this.increment())
    this.decrementBtn.addEventListener('click', () => this.decrement())
    this.resetBtn.addEventListener('click', () => this.reset())
  }
  
  increment() {
    this.count++
    this.updateDisplay()
  }
  
  decrement() {
    this.count--
    this.updateDisplay()
  }
  
  reset() {
    this.count = 0
    this.updateDisplay()
  }
  
  updateDisplay() {
    this.countElement.textContent = this.count
  }
}

// Initialize the counter app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new CounterApp()
})