import React from 'react'
import Card from '../components/Card'
import { Button } from '../components/ui/button'

function Home() {
  return (
    <div>
        Home
        <Card content = {"card 1"}/>
        <Card content = {"card 2"}/>
        <Card content = {"card 3"}/>
        <Button>Submit</Button>
    </div>
  )
}

export default Home