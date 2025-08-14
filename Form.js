document.addEventListener('DOMContentLoaded', function() { 
     const form = document.getElementById('777');
     form.addEventListener('submit', function(event) {
          event.preventDefault();
          const nome = document.getElementById('name').value;
          const telefone = document.getElementById('telefone').value;
          const email = document.getElementById('email').value;
          const idade = document.getElementById('idade').value;
          const senha = document.getElementById('senha').value;
          const curso = document.getElementById('curso').value;
     
     });
});