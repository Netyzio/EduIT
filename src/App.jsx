import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

function App() {
  const [status, setStatus] = useState('checking...')

  useEffect(() => {
    supabase.from('communities').select('*').then(({ data, error }) => {
      if (error) setStatus('ERROR: ' + error.message)
      else setStatus('OK — got ' + data.length + ' communities')
      console.log('data:', data, 'error:', error)
    })
  }, [])

  return (
      <div style={{ padding: 20, fontFamily: 'monospace' }}>
        <h1>EduIT</h1>
        <p>Supabase status: {status}</p>
      </div>
  )
}

export default App