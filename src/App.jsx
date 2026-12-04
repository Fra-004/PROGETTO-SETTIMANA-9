import { useState } from 'react'
import Header from './components/header'
import TvShowsHeader from './components/tvshowHeader'
import './App.css'
import Gallery from './components/film'


function App() {

  return (
   <>
      <Header />
      <TvShowsHeader />
      <Gallery title="Harry Potter" query="harry potter" />
      <Gallery title="Avengers" query="avengers" />
      <Gallery title="Star Wars" query="star wars" />
      
    </>
  )

 
}

export default App
