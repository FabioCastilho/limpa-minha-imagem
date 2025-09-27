
let arquivoSelecionado = null;

const inputArquivo = document.getElementById('imageInput');
const cleanButton = document.getElementById('cleanButton');
const resultDiv = document.getElementById('result');

function limparImagem() {

  if (!arquivoSelecionado) {
    alert("Por favor, selecione uma imagem primeiro.");
    return; 
  }

  const img = new Image();
  const reader = new FileReader();
  
  reader.onload = function(e) {
    img.src = e.target.result;
    
    img.onload = function() {

      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      
      const imagemLimpaURL = canvas.toDataURL('image/jpeg');
    
      const downloadLink = document.createElement('a');
      downloadLink.href = imagemLimpaURL;
      downloadLink.download = 'imagem-limpa.jpeg';
      downloadLink.textContent = 'Clique para baixar a imagem limpa';
      
      resultDiv.innerHTML = '';
      resultDiv.appendChild(downloadLink);
    };
  };
  
  reader.readAsDataURL(arquivoSelecionado);
}


inputArquivo.addEventListener('change', (evento) => {

  arquivoSelecionado = evento.target.files[0];
});

cleanButton.addEventListener('click', () => {

  limparImagem();
});