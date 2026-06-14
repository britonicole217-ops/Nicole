function abrirLogin(){

document.getElementById("homePage").style.display="none";
document.getElementById("loginPage").style.display="block";

}

function voltarInicio(){

document.getElementById("loginPage").style.display="none";
document.getElementById("homePage").style.display="block";

}

function entrar(){

let email =
document.getElementById("email").value;

let pin =
document.getElementById("pin").value;

if(email != "" && pin != ""){

document.getElementById("loginPage").style.display="none";
document.getElementById("appPage").style.display="block";

}else{

alert("Preencha o Email e o PIN.");

}

}

function inicio(){

document.getElementById("conteudo").innerHTML = `

<div class="grid">

<div class="menu-card" onclick="enfermeiro()">
👩‍⚕️
<p>Falar com Enfermeiro</p>
</div>

<div class="menu-card" onclick="triagem()">
🩺
<p>Triagem Inicial</p>
</div>

<div class="menu-card">
📹
<p>Acompanhamento</p>
</div>

<div class="menu-card">
💊
<p>Lembretes</p>
</div>

</div>

<div class="health-card">
❤️ Monitorização de Saúde
</div>

<div class="reminder-card">
<h3>Próximo lembrete</h3>
<p>Medicação - 08:00</p>
<p>1 comprimido</p>
</div>

`;

}

function historico(){

document.getElementById("conteudo").innerHTML = `

<div class="reminder-card">

<h3>📄 Histórico Clínico</h3>

<br>

<p>✔ Triagem concluída</p>

<br>

<p>✔ Consulta de enfermagem</p>

<br>

<p>✔ Monitorização semanal</p>

<br>

<p>✔ Atualização de medicação</p>

</div>

`;

}

function mensagens(){

document.getElementById("conteudo").innerHTML = `

<div class="reminder-card">

<h3>💬 Conversa com Enfermeiro</h3>

<br>

<p><strong>Enfermeiro:</strong> Olá, como se sente hoje?</p>

<br>

<p><strong>Paciente:</strong> Estou melhor.</p>

<br>

<input
type="text"
placeholder="Escreva uma mensagem..."
style="
width:100%;
padding:12px;
border-radius:10px;
border:1px solid #ccc;
">

</div>

`;

}

function perfil(){

document.getElementById("conteudo").innerHTML = `

<div class="reminder-card">

<h3>👤 Perfil</h3>

<br>

<p>Nome: Maria Silva</p>

<br>

<p>Idade: 34 anos</p>

<br>

<p>Grupo Sanguíneo: O+</p>

<br>

<p>Contacto: 9910000</p>

<br>

<p>Email: maria@email.com</p>

</div>

`;

}

function enfermeiro(){

document.getElementById("conteudo").innerHTML = `

<div class="reminder-card">

<h3>👩‍⚕️ Enfermeiro Online</h3>

<br>

<p>Bem-vindo ao atendimento.</p>

<br>

<p>Selecione um motivo:</p>

<br>

<button onclick="alert('Pedido enviado ao enfermeiro.')">
Dor ou Desconforto
</button>

<br><br>

<button onclick="alert('Pedido enviado ao enfermeiro.')">
Dúvida sobre Medicação
</button>

<br><br>

<button onclick="alert('Pedido enviado ao enfermeiro.')">
Outro Assunto
</button>

</div>

`;

}

function triagem(){

document.getElementById("conteudo").innerHTML = `

<div class="reminder-card">

<h3>🩺 Triagem Inicial</h3>

<br>

<p>Está com febre?</p>

<br>

<button onclick="respostaTriagem('Sim')">
Sim
</button>

<br><br>

<button onclick="respostaTriagem('Não')">
Não
</button>

</div>

`;

}

function respostaTriagem(resposta){

alert(
"Resposta registada: " + resposta +
". Um enfermeiro irá analisar."
);

}

inicio();

