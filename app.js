//importando as dependencias
const express       = require("express")
const cors          = require("cors")
const bodyParser    = require("body-parser")


//Para criar a comunicação entre a API e o equipamento IoT, é necessario instalar
// a dependencia mqtt => nom install mqtt --save
const mqtt = require('mqtt')

//Criando um cliente para se comunicar com o servidor MQTT 
//através do protocolo mqtt
const mqttClient = mqtt.connect('mqtt://broker.hivemq.com')



//criando um objeto para manipular o express
const app = express()

//conjunto de permissões a serem aplicados no CORS da API
const corsOption = {
    origin: [""], 
    methods: "POST", 
    allowedHeaders: ["content-type", "Autorizations"]
}

//configurando as permissões da API atravez do CORS
app.use(cors(corsOption))

app.post("/v1/iot/led", cors(), bodyParser.json,  async function(request, response){ 

    let dadosBody = request.body

    if (dadosBody.comando == 'ligar')
        mqttClient.publish('senaijandira/sala/manha/5', 'LIGAR')
    else if(dadosBody.comando == 'Desligar')
        mqttClient.publish('senaijandira/sala/manha/5', 'DESLIGAR')
    

    response.status(200)
    response.json({'message': 'Comando enviado com sucesso'})
})

app.listen(8080, function(){
    console.log("API funcionando e aguardando requisições!")
})