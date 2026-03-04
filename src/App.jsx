import { useEffect, useState } from 'react'
import axios from 'axios';



function App() {
  const [actors, setActors] = useState([]);

  function fetchActors() {
    axios.get("https://lanciweb.github.io/demo/api/actors/")
      .then(response => setActors(response.data))
      .catch()
  }
  useEffect(fetchActors, [])

  return (
    <main className="conteiner ">
      <header>
        <h1>
          Lista Attori:
        </h1>

      </header>
      <section className="actors">


        {actors.map(actor => (

          <article key={actor.id} className="actor">
            <div className="img-actors">
              <img src={actor.image} alt="" />
            </div>
            <div className="info-actor font-card .design-card">
              <p>
                {actor.name}-{actor.birth_year}
              </p>
            </div>

            <div className="nationality-actor font-card .design-card">
              <span>
                {actor.nationality}
              </span>
            </div>
            <ul className="awards-actor font-card .design-card">
              <li>
                {actor.awards}
              </li>
            </ul>




          </article>
        ))}




      </section>
    </main>
  )
}

export default App
