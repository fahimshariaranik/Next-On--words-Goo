import Country from './assets/Managejsx/country'
import './App.css'
import { Suspense } from 'react'

const CountryPromised= fetch("https://openapi.programming-hero.com/api/all")
.then(res => res.json())

function App() {
  
  return (
    <>
   <Suspense fallback={<h2>Countryes are Lodding</h2>}>
      <Country CountryPromised={CountryPromised}></Country>
   </Suspense>
    </>
  )
}

export default App
