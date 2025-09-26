import logo from './logo.svg';
import './App.css';

function App() {
  // JavaScript code

    const user = {
      name: "Boubacar BAH",
      age: 18,
      email: "boubacar@gmail.com",
      hobbies: ["jouer", "lire", "coder"],  
    };

    // Fonction pour déterminer le style de couleur basé sur l'âge
      
    const getAgeStyle = (age) => {
      if (age < 18)
        return { background:"red"}
       else if (age < 25) {
        return { background: "blue"}
      }   else {
        return { background: "gray"}
      }
    };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Carte Utilisateur</h1>
        <div className='user-card' style={getAgeStyle(user.age)}>
          <div>{user.name}</div>
          <div>{user.age} ans</div>
          <div>{user.email}</div>
          {user.hobbies.map((hobby, index) => (
            <div key={index} className='hobby'>{hobby}</div>
          
))}
        </div>
      </header>
    </div>
  );
}

export default App;
