function functionName() {
    const input = document.querySelector('input[type="text"]');
    const name = input.value;
    const greeting = document.createElement('p');
    greeting.style.color = 'cyan';
    greeting.style.fontSize = '36px';
    greeting.textContent = 'Hi ' + name;
    document.body.appendChild(greeting);
    input.style.display = 'none';
    
    
    setTimeout(() => {
        const prompt = document.createElement('p');
        prompt.style.color = 'black';
        prompt.textContent = 'you might wanna move';
        document.body.appendChild(prompt);
        
        setTimeout(() => {
            prompt.remove();
            document.getElementById('id2').click();
        }, 1000);
    }, 1000);
}

const input = document.querySelector('input[type="text"]');

input.addEventListener('click', function() {
    input.placeholder = 'Name??';
});                         


input.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        functionName();
    }
});



setTimeout(() => {
    if (input.value === '') {
        input.placeholder = 'NAME???';
    } else {
        const prompt = document.createElement('p');
        prompt.style.color = 'white';
        prompt.textContent = '';
        document.body.appendChild(prompt);
       
        setTimeout(() => {
            prompt.remove();
        }, 5000);
    }
}, 5000); 
document.getElementById('id2').addEventListener('click', function() {
    const input = document.querySelector('input[type="text"]');
    
    if (input.value.trim() === '') {
        alert('Please enter your name first!');
        return;
    }

    if (document.querySelector('.option-div')) {
        return;
    }

    document.getElementById('id2').style.display = 'none';
    document.querySelector('h1').style.display = 'none';
    document.querySelectorAll('p').forEach(p => p.style.display = 'none');
    
    const optionDiv = document.createElement('div');
    optionDiv.className = 'option-div';
    optionDiv.innerHTML = `
        <h2>Choose a place:</h2>
        <button class="place-btn" onclick="goToPlace('x')">Femicide</button>
        <button class="place-btn" onclick="goToPlace('y')">Sudan</button>
        <button class="place-btn" onclick="goToPlace('z')">World Hunger</button>
    `;
    document.body.appendChild(optionDiv);
});

function goToPlace(place) {
    if (place === 'x') {
        window.location.href = 'femicide.html';
    } else if (place === 'y') {
        window.location.href = 'sudan.html';
    } else if (place === 'z') {
        window.location.href = 'starve.html';
    }
}

