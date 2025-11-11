
import ProgressTracker from './Components/ProgressTracker'
import Taskform from './Components/Taskform'
import Tasklist from './Components/Tasklist'

export default function App() {
  return (
    <div>
      <h1>Task Buddy</h1>
      <p>Your friendly Task Manager</p>
      <Taskform />
      <Tasklist />
      <ProgressTracker />
      <button>Clear all Tasks</button>
    </div>
  )
}
