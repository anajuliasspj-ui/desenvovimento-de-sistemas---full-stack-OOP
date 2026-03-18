const express = require('express');
const cors = require('cors'); 

const app = express();
const port = 3000; 

app.use(cors());
app.use(express.static('public'));

class SensorSimulado {
    constructor(tipo) {
        this.tipo = tipo;
    }

    lerDado() {
        const valorCpu = (Math.random() * 90 + 5).toFixed(2);
        const valorRam = (Math.random() * 80 + 10).toFixed(2);
        const valorTemp = (Math.random() * 40 + 30).toFixed(1);

        return {
            tipo: this.tipo,
            cpu: valorCpu,
            ram: valorRam,
            temperatura: valorTemp,
            timestamp: new Date().toLocaleTimeString()
        };
    }
}


const meuSensor = new SensorSimulado("Sistema SkyNode");


app.get('/api/sensor', (req, res) => {
    const dados = meuSensor.lerDado();
    res.json(dados);
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});


const monitorCPU = new ComponenteMonitor('cpu-valor', 'cpu-barra', 'bloco-cpu');
const monitorRAM = new ComponenteMonitor('ram-valor', 'ram-barra', 'bloco-ram');
const monitorTemp = new ComponenteMonitor('temp-valor', 'temp-barra', 'bloco-temp');

async function buscarDados() {
    try {
        const resposta = await fetch('http://localhost:3000/api/sensor');
        const dados = await resposta.json();

        
        monitorCPU.atualizar(dados.cpu);
        monitorRAM.atualizar(dados.ram);
        monitorTemp.atualizar(dados.temperatura);

        console.log("Sistema atualizado via Classe Base");
    } catch (erro) {
        console.error("Erro na busca:", erro);
    }
}

setInterval(buscarDados, 2000);
buscarDados();


const monitorCPU  = new CardHardware('cpu-valor', 'cpu-barra', 'bloco-cpu', 'CPU');
const monitorRAM  = new CardHardware('ram-valor', 'ram-barra', 'bloco-ram', 'RAM');
const monitorTemp = new CardHardware('temp-valor', 'temp-barra', 'bloco-temp', 'TEMP');


async function buscarDados() {
    try {
        const resposta = await fetch('http://localhost:3000/api/sensor');
        const dados = await fetchJson(resposta); 

        monitorCPU.atualizar(dados.cpu);
        monitorRAM.atualizar(dados.ram);
        monitorTemp.atualizar(dados.temperatura);
    } catch (erro) {
        console.error("Erro na conexão:", erro);
    }
}