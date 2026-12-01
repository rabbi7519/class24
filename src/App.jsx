
import './App.css'
import Button from './components/Button'


function App() {
  

  return (
   <>
   <div className="flex gap-3">
      <Button className={"bg-red-600"} btntext={"Don't Click"}/>
      <Button btntext={"Click"}/>
      <Button btntext={"Delete"}/>
   </div>
   </>
  )
}

export default App
