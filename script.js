async function buscarDados() {
    try {
        const resposta = await fetch('http://localhost:3000/api/sensor');
        const dados = await resposta.json();

        
        document.getElementById('cpu-valor').innerText = dados.cpu;
        document.getElementById('ram-valor').innerText = dados.ram;
        document.getElementById('temp-valor').innerText = dados.temperatura;

        
        if (document.getElementById('cpu-barra')) {
            document.getElementById('cpu-barra').style.width = dados.cpu + "%";
            document.getElementById('ram-barra').style.width = dados.ram + "%";
            document.getElementById('temp-barra').style.width = dados.temperatura + "%";
        }

        console.log("Dados recebidos:", dados);
    } catch (erro) {
        console.error("Erro ao buscar dados do servidor:", erro);
    }
}


setInterval(buscarDados, 2000); 

buscarDados();

async function buscarDados() {
    try {
        const resposta = await fetch('http://localhost:3000/api/sensor');
        const dados = await resposta.json();

        
        document.getElementById('cpu-valor').innerText = dados.cpu;
        document.getElementById('ram-valor').innerText = dados.ram;
        document.getElementById('temp-valor').innerText = dados.temperatura;

        if (document.getElementById('cpu-barra')) {
            document.getElementById('cpu-barra').style.width = dados.cpu + "%";
            document.getElementById('ram-barra').style.width = dados.ram + "%";
            document.getElementById('temp-barra').style.width = dados.temperatura + "%";
        }

        
        const todosOsBlocos = document.querySelectorAll('.bloco-pastel');
        const blocoTemp = todosOsBlocos[2]; 

        
        if (parseFloat(dados.temperatura) > 35) {
            blocoTemp.classList.add('alertacritico');
        } else {
            blocoTemp.classList.remove('alertacritico');
        }

        console.log("Dados monitorados:", dados);
    } catch (erro) {
        console.error("Erro ao conectar:", erro);
    }
}

setInterval(buscarDados, 2000);
buscarDados();

class ComponenteMonitor {
    constructor(idValor, idBarra, idBloco) {
        
        this.elementoValor = document.getElementById(idValor);
        this.elementoBarra = document.getElementById(idBarra);
        this.elementoBloco = document.getElementById(idBloco);
    }

   
    atualizar(valor) {
        if (!this.elementoValor) return;

        
        this.elementoValor.innerText = valor;

        
        if (this.elementoBarra) {
            this.elementoBarra.style.width = valor + "%";
        }

        
        this.verificarAlerta(valor);
    }

    verificarAlerta(valor) {
        const limite = 80; 
        
        if (parseFloat(valor) > limite) {
            this.elementoBloco.classList.add('alertacritico');
        } else {
            this.elementoBloco.classList.remove('alertacritico');
        }
    }
}

class CardHardware extends ComponenteMonitor {
    constructor(idValor, idBarra, idBloco, tipo) {
     super(idValor, idBarra, idBloco);
        this.tipo = tipo; 
    }

    
    atualizar(valor) {
     
        super.atualizar(valor);

       
        this.personalizarMensagem(valor);
    }

    personalizarMensagem(valor) {
        const valorNum = parseFloat(valor);
        
        
        if (this.tipo === 'TEMP' && valorNum > 38) {
            this.elementoBloco.style.animation = "shaking 0.2s infinite";
        } else {
            this.elementoBloco.style.animation = "";
        }
    }
}