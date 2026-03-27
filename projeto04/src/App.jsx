

// function App(){

//   return(

//     <p>Salve Jorge</p>
//   )
// }

// export default App


function App(){

  const nome = "Joao"


  const idade = 25

  const numero1 = 15
  const numero2 = 15
  
  const cidade = "São Paulo"
  const pais = "Brasil"

  const nome1 = "Maria"
  const idade1 = "77"
  const profisao = "Design"
  

  const estudandoReact = true;

  const produto = {produto:'Notbook'   , valor:'R$3.500'}

  const saudacao = "Bom dia"
  const nome2 = "Carlos"

  const numero3 = {numero3:5   , numero4:8}

  const ano = "2026"
  
  const nome4 = {nome4:"Lucas" , curso:"React", escola:"Faculdade Flamingo"}

  const anoNascimento = {anoNascimento: 2000 , anoAtual: 2026}

  const numeroFavorito = 7

  const temperatura ={temperatura:"28" , cidade1:"Rio de Janeiro"}

  const name = {name:"Ana" , idade:"22" , hobby:"Ler Livros"}

 

 
  
  
  return(
  <> 


<div className="ex1">
  
    <h1>Ex01</h1>
    <strong>Olá meu nome é {nome}</strong>
    <hr/>


    <h1>Ex02</h1>
    <strong>Eu tenho {idade} anos </strong>
    <hr />


    <h1>Ex03</h1>
    <strong>A soma dos números é {numero1 + numero2}</strong>
    <hr />




    <h1>Ex04</h1>
    <strong>Eu moro em {cidade} - {pais} </strong>

    <hr />

    <h1>Ex05</h1>
    <strong>Estou estudando React: {estudandoReact ? "true" : "false"}</strong>
    <hr />

    <h1>Ex06</h1>
    <strong>Meu nome é {nome1}, tenho {idade1} anos, atuo na area de {profisao}</strong>
    <hr />  

    <h1>Ex07</h1>
    <strong>Produto:{produto.produto} <br /> Valor: {produto.valor}</strong>
    <hr />

    <h1>Ex08</h1>
    <strong>{saudacao}, {nome2}</strong>
    <hr />

    <h1>Ex09</h1>
    <strong>{numero3.numero3 * numero3.numero4}</strong>

    <hr />

    <h1>Ex10</h1>
    <strong>Estamos no ano de {ano}</strong>
    <hr />

    <h1>Ex11</h1>
    <strong>{nome4.nome4} estuda {nome4.curso} na {nome4.escola}</strong>
    <hr />

    <h1>Ex12</h1>
    <strong>Idade aproximada: {anoNascimento.anoAtual  - anoNascimento.anoNascimento}</strong>
    <hr />

    <h1>Ex13</h1>
    <strong>Meu número favorito é {numeroFavorito} </strong>
    <hr />

    <h1>Ex14</h1>
    <strong>A temperatura em {temperatura.cidade1} é {temperatura.temperatura} °C </strong>
    <hr />

    <h1>Ex15</h1>
    <strong>Perfil <br /> Nome : {name.name} <br /> Idade: {name.idade} <br /> Hobby: {name.hobby}</strong>



    

</div>
</>
    

  )
}

export default App

