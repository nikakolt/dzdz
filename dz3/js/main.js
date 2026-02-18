document.addEventListener("DOMContentLoaded", function(){


const button = document.getElementById('myButton');
let isActive = false;

button.addEventListener('click', function() {
isActive = !isActive;
            
if (isActive) {
this.style.backgroundColor = '#4ecdc4';
this.style.margin = '30px';
this.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
this.classList.add('active');
                
this.textContent = ' Активировано!';
} else {
this.style.backgroundColor = '';
this.style.margin = '';
this.style.background = '';
this.classList.remove('active');
this.textContent = ' Кликни меня!';
}
});

        
button.addEventListener('mouseenter', function() {
if (!isActive) {
this.style.backgroundColor = '#ff9ff3';
}
});
button.addEventListener('mouseleave', function() {
 if (!isActive) {
this.style.backgroundColor = '';
}
});











    });