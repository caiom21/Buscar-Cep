const form = document.getElementById('addressForm');
const cepInput = document.getElementById('cepInput');
const addressInfo = document.getElementById('addressInfo');

form.addEventListener('submit', function(event) {
  event.preventDefault();
  const cep = cepInput.value.replace(/\D/g, '');
  
  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      throw new Error('CEP não encontrado');
    })
    .then(data => {
      addressInfo.textContent = `Endereço: ${data.logradouro}, ${data.bairro}, ${data.localidade}, ${data.uf}`;
      
      localStorage.setItem('cep', cep);
      localStorage.setItem('address', JSON.stringify(data));
    })
    .catch(error => {
      addressInfo.textContent = error.message;
    });
});

document.addEventListener('DOMContentLoaded', function() {
  const savedCep = localStorage.getItem('cep');
  const savedAddress = localStorage.getItem('address');
  
  if (savedCep) {
    cepInput.value = savedCep;
  }
  
  if (savedAddress) {
    const data = JSON.parse(savedAddress);
    addressInfo.textContent = `Endereço: ${data.logradouro}, ${data.bairro}, ${data.localidade}, ${data.uf}`;
  }
});
