import { createRoot } from 'react-dom/client'
import "./index.css"
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import RacipeContext from './Context/RacipeContext.jsx'

createRoot(document.getElementById('root')).render(
    <RacipeContext>
<BrowserRouter>
<App />
</BrowserRouter>

    </RacipeContext>
)
