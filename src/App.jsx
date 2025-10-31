import { Suspense } from 'react'
import './App.css'
import Bottoles from './bottoles/Bottoles'

function App() {

  const dataPromiss = fetch('data.json')
    .then(res => res.json())
    
  return (
    <>
      <h2>Watter Bottoles</h2>
      <div>
        <Suspense fallback={<h3>Data Loading......</h3>}>
          <Bottoles dataPromiss={dataPromiss}></Bottoles>
        </Suspense>
      </div>
    </>
  )
}

export default App
