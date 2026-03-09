import React from 'react'
import Card from './components/card'
import {House, LampDesk, CircleFadingPlus, BrushCleaning, EggFried, ShieldAlert, User, TentTree} from 'lucide-react'


const App = () => {
  const data = [
    {
      username:'Hinbl Tone Analyer',
      icon: <House/>
    },
    {
      username:'Seo Analyzer Optimizer',
      icon: <LampDesk/>
    },
    {
      username:'Content Optimizer',
      icon: <CircleFadingPlus />
    },
    {
      username: 'Pound Neceind',
      icon: <BrushCleaning />
    },
    {
      username: 'Poat Fhuin Fielcing',
      icon: <EggFried />
    },
    {
      username: 'Gujot Guiid Bucuzox',
      icon: <ShieldAlert />
    },
    {
      username: 'Sugiccit pry Optimizer',
      icon: <User />
    },
    {
      username: 'Soog Miuci Tio, Epciozer',
      icon: <TentTree />
    }
  ]
  return (
    <div className='rootcard'>
      {data.map((user, index)=>{
        return (
          <div key={index}> 
            <Card name={user.username} icon={user.icon}/>
          </div>
        )
      })}
    </div>
  )
}

export default App