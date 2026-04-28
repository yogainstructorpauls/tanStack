import { createFileRoute } from '@tanstack/react-router'
import { useSuspenseQuery } from '@tanstack/react-query'

export const Route = createFileRoute('/pokemon')({
  component: PokemonComponent,
})

function PokemonComponent() {
  const { data } = useSuspenseQuery({
    queryKey: ['pokemon'],
    queryFn: async () => {
      const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100')
      const json = await res.json()
      return json.results 
    },
  })
  return (
    <div>
      <h3>Pokemon:</h3>
      <ul>
        {data.map((pokemon: any) => (
          <li key={pokemon.name}>{pokemon.name}</li>
        ))}
      </ul>
    </div>
  )
}
