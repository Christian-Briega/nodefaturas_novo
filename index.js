const http = require('http');
const porta = 4000


const server = http.createServer((req, res) => {
    console.log('url: ',req.url);
    res.end('SENAI Projetos, Christian');


});


server.listen(porta, () => {
    console.log('Servidor rodando');
    console.log('Endereco: http://localhost:'+porta);
});
