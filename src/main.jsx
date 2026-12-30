import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource/silkscreen/400.css'
import '@fontsource/silkscreen/700.css'
import 'locomotive-scroll/dist/locomotive-scroll.css'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')).render(<App />)
