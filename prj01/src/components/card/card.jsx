import { useState } from 'react'
import './Card.css'

function Card() {
  const [email, setEmail] = useState('')
  const [comentario, setComentario] = useState('')
  const [listaComentarios, setListaComentarios] = useState([])

  function enviarComentario(e) {
    e.preventDefault()

    if(email === '' || comentario === ''){
      alert('Preencha todos os campos!')
      return
    }

    const novoComentario = {
      id: Date.now(),
      email: email,
      texto: comentario,
      data: new Date().toLocaleString('pt-BR')
    }

    setListaComentarios([novoComentario, ...listaComentarios])

    setEmail('')
    setComentario('')
  }

  return (
    <section className="container-card">
      <h1>💬 Seção de Comentários</h1>

      <form onSubmit={enviarComentario} className="formulario">
        <input
          type="email"
          placeholder="Digite seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          placeholder="Digite seu comentário"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
        ></textarea>

        <button type="submit">Enviar comentário</button>
      </form>

      <div className="comentarios">
        {listaComentarios.length === 0 ? (
          <p className="sem-comentario">
            Nenhum comentário por enquanto... seja o primeiro 🚀
          </p>
        ) : (
          listaComentarios.map((item) => (
            <div className="comentario-card" key={item.id}>
              <h3>{item.email}</h3>
              <span>Em {item.data}</span>
              <p>{item.texto}</p>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default Card