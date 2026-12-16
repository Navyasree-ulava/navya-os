import { me } from './data'

export default function App() {
  return (
    <div className="grid h-full place-items-center">
      <h1 className="font-serif text-6xl italic">{me.first}</h1>
    </div>
  )
}
