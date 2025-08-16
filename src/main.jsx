import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PrimerComponente from './PrimerComponente'
import SegundoComponente from './SegundoComponente'
import TercerComponente from './TercerComponente'
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SegundoComponente/>
    <section className='seccion-cards'>
      <TercerComponente/>
      <TercerComponente/>
      <TercerComponente/>
    </section>
    <PrimerComponente/>
  </StrictMode>,
)
