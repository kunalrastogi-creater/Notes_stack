import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar'
import NoteInput from './components/Noteinput'
import NotesList from './components/NoteList'
import useLocalStorage from './components/useLocalStorage'

function App() {
  const [onAdded ,setIsOnAdded]=useState(false);
  const [notes, setNotes] = useLocalStorage("notes", []);
  const onAddClick = ()=>{
      setIsOnAdded(true);
  }
 

  return (
    <>
    <Navbar onAddClick={onAddClick}/>
    {onAdded && <NoteInput notes={notes} setNotes={setNotes} setIsOnAdded={setIsOnAdded}/>}

    <NotesList notes={notes} setNotes={setNotes} />
    
    </>
  )
}

export default App
