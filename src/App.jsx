
// importa os hooks useEffect e useState do react
import { useEffect, useState } from 'react'

// importa o arquivo de estilização css
import './App.css'

function App() {

  // armazena o nome digitado pelo usuario
  // inicialmente, possui uma string vazia
  const [nome, setNome] = useState("")

  // armazena o pokemon que sera pesquisado
  const [busca, setBusca] = useState("")

  // armazena os dados retornados pela api
  // inicialmente, possui o valor null (nenhum dado)
  const [pokemon, setPokemon] = useState(null)

  // controla o carregamento da requisicao
  const [carregando, setCarregando] = useState(false)

  // armazena possiveis mensagens de erro
  const [erro, setErro] = useState("")

  // o useEffect executa quando o estado busca e alterado
  useEffect(() => {

    // se a busca estiver vazia, interrompe a execucao
    // isso evita uma requisicao desnecessaria a api
    if (!busca) return

    // inicia o carregamento e limpa os resultados anteriores
    setCarregando(true)
    setErro("")
    setPokemon(null)

    // realiza uma requisicao http a api pokeapi
    // utilizando o nome ou numero do pokemon
    fetch(`https://pokeapi.co/api/v2/pokemon/${busca}`)

      // verifica se a resposta da api foi bem sucedida
      .then(resposta => {
        if (!resposta.ok) {
          throw new Error("Pokemon nao encontrado")
        }

        // converte a resposta da requisicao para json
        return resposta.json()
      })

      // armazena os dados recebidos no estado pokemon
      // fazendo com que o react atualize a interface
      .then(dados => setPokemon(dados))

      // captura possiveis erros durante a requisicao
      .catch(erro => {
        console.error("erro ao buscar pokemon:", erro)
        setErro("Pokemon nao encontrado! Tente novamente.")
      })

      // finaliza o carregamento da requisicao
      .finally(() => {
        setCarregando(false)
      })

  }, [busca]) // array de dependencias: monitora alteracoes na busca


  // retorna os elementos que serao exibidos na tela
  return (
    <div className="container">

      {/* titulo principal da aplicacao */}
      <h1>Minha Pokedex</h1>

      <p className="subtitulo">
        Pesquise seu Pokemon favorito!
      </p>

      {/* campo para o usuario digitar o nome do pokemon */}
      <div className="area-busca">

        <input
          id="nome_pokemon"
          type="text"
          placeholder="Digite o nome ou numero do Pokemon"
          value={nome}
          onChange={evento => setNome(evento.target.value)}
          onKeyDown={evento => {
            if (evento.key === "Enter") {
              pesquisar()
            }
          }}
        />

        {/* botao responsavel por iniciar a consulta */}
        <button onClick={pesquisar}>
          Procurar
        </button>

      </div>

      {/* funcao responsavel por preparar o nome da pesquisa */}
      <div className="area-aleatorio">
        <button onClick={() => {
          const numero = Math.floor(Math.random() * 151) + 1

          setNome(String(numero))
          setBusca(String(numero))
        }}>
          Pokemon aleatorio
        </button>
      </div>

      {/* renderizacao condicional: mostra o carregamento */}
      {carregando && (
        <p className="carregando">
          Carregando Pokemon...
        </p>
      )}

      {/* renderizacao condicional: mostra a mensagem de erro */}
      {erro && (
        <p className="erro">
          {erro}
        </p>
      )}

      {/* renderizacao condicional:
      exibe os dados somente quando pokemon possui um valor */}
      {pokemon && (
        <div className="cartao-pokemon">

          {/* exibe o numero do pokemon na pokedex */}
          <p className="numero">
            Nº {String(pokemon.id).padStart(3, "0")}
          </p>

          {/* exibe a imagem retornada pela api */}
          <img
            src={
              pokemon.sprites.other["official-artwork"].front_default ||
              pokemon.sprites.front_default
            }
            alt={pokemon.name}
          />

          {/* exibe o nome do pokemon */}
          <h2>
            {pokemon.name}
          </h2>

          {/* percorre a lista de tipos do pokemon */}
          <div className="tipos">
            {pokemon.types.map(item => (
              <span key={item.type.name}>
                {item.type.name}
              </span>
            ))}
          </div>

          {/* exibe a altura e o peso do pokemon */}
          <div className="informacoes">

            <div>
              <strong>Altura</strong>
              <p>{pokemon.height / 10} m</p>
            </div>

            <div>
              <strong>Peso</strong>
              <p>{pokemon.weight / 10} kg</p>
            </div>

          </div>

        </div>
      )}

    </div>
  )

  // funcao responsavel por iniciar a pesquisa
  function pesquisar() {

    // pega o valor digitado, remove espacos extras
    // e transforma todas as letras em minusculas
    const valor = nome.trim().toLowerCase()

    // verifica se o campo esta vazio
    if (!valor) {
      setErro("Digite o nome de um Pokemon!")
      setPokemon(null)
      return
    }

    // atualiza o estado busca
    // fazendo com que o useEffect execute novamente
    setBusca(valor)

  }

}

export default App
