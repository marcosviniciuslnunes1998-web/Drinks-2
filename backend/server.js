require ('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express ();
app.use (cors());
app.use (express.json());
app.get('/',(req,res) =>{res.send('Servidor do Mn Drink funcionando!')

});
app.get('/favoritos',(req,res) => {res.send('Aqui ficarão os Drinks Favoritos!');

});
app.post('/mensagem', async (req, res) => {
    const texto = req.body.mensagem;
    const historico = Array.isArray(req.body.historico) ? req.body.historico : [];
    try {
    const resposta= await fetch ('https://api.groq.com/openai/v1/chat/completions',{
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.GROQ_API_KEY}`
        },
 body:JSON.stringify ({
    model:'openai/gpt-oss-120b',
    messages : [
        {
            role:'system',
            content:`Você é uma mixologista e bartender. Responda em português brasileiro e tire dúvidas sobre drinks e como prepará-los,Seja breve.`

        },
        ...historico,
        {role:'user',
        content: texto 
        }
    ]
 })
    });
    const dados = await resposta.json();
    
    if (!resposta.ok) {
    console.error('Erro da Groq:', resposta.status, dados);
     throw new Error('A Groq retornou um erro');
      
}
    
res.json({
    resposta:dados.choices[0].message.content
});
    } catch(erro) {
        console.error('Erro na Ananda:', erro);
        res.status(500).json({
            erro:'Erro ao consultar Ananda'
        });

    }
});
const PORT = process.env.PORT || 3000;

app.listen (PORT, '0.0.0.0',() => {console.log(`Servidor rodando na porta ${PORT}`);

});