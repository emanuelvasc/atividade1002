

function APIexercicio1() {
    
    function buscarGatinho() {
        var status = document.getElementById("status");
        var imagem = document.getElementById("foto-gato");

        status.innerText = "Buscando Gatinho na Nuvem...";

        //O Fetch inicia a viagem até a API
        fetch("https://api.thecatapi.com/v1/images/search")
        .then(function(resposta){
            //primeiro 'then': transforma a resposta bruta em json
            return resposta.json();
        })
        .then(function(dados) {
            //segundo 'then': Usa os dados (lembrando que a API de gatos manda uma lista)
            var urlGato = dados[0].url;

            imagem.src = urlGato;
            imagem.style.display = "block";
            status.innerText = "Gatinho carregado com sucesso!";
        })
        .catch(function(erro){
            //O 'catch' trata se algo der errado (ex: internet caiu)
        status.innerText = "Ops! O mesnageiro se perdeu.";
        console.error("Erro no fetch:", erro);
        });
    }
    
     
    return (
    <div
    style={{
        padding: "20px",
        border: "2px solid #71E1FF",
        marginTop: "10px",
        textAlign: "center",
    }}>
      <h2>API Externa: The Cat Api</h2>
      <button
      onClick={buscarGatinho}
      style={{ padding: "10px", cursor: "pointer"}}>
        Trazer Novo Gatinho
      </button>
      <p id='status'>Aguardando comando...</p>
      <img id='foto-gato' src="" alt="Gato"
      style={{
        width: "250px",
        display: "none",
        margin: "10px auto",
        borderRadius: "10px",
      }} 
      />
    </div>
  );
}

export default APIexercicio1
