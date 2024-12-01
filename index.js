document.getElementById('characterForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const basicInfo = document.getElementById('basicInfo').value;

    const characterList = document.getElementById('characterList');
    const listItem = document.createElement('li');
    listItem.textContent = `${firstName} ${lastName} - ${basicInfo}`;
    characterList.appendChild(listItem);

    // Limpiar el formulario
    this.reset();
});

document.getElementById('reportVisited').addEventListener('click', function() {
    alert('Sujeto reportado como visitado.');
});

document.getElementById('reportVerbalWarning').addEventListener('click', function() {
    alert('Aviso verbal dado