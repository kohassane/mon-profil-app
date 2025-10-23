import React, {Component} from "react";
import './css/style.css'

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      personne: {
        fullName: "KONE Hassane",
        bio: "Développeur passionné par les technologies web et mobile.",
        imgSrc: "https://fr.freepik.com/photos-gratuite/composition-abstraite-lumiere-ultraviolette-uv_21794895.htm#fromView=serie&page=1&position=6&from_element=series_block", 
        profession: "Ingénieur Télécoms"
      },
      montre: false,
      tempsEcoule: 0
    };
  }

  // Méthode pour basculer l'état 'montre'
  toggleAffichage = () => {
    this.setState(prevState => ({
      montre: !prevState.montre
    }));
  };

  // Cycle de vie : appelé après le montage
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        tempsEcoule: prevState.tempsEcoule + 1
      }));
    }, 1000);
  }

  // Nettoyage de l'intervalle lors du démontage
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { personne, montre, tempsEcoule } = this.state;




  return (
    <div className="App">
        <h1>Mon Profil</h1>
        <button onClick={this.toggleAffichage}>
          {montre ? "Cacher le profil" : "Afficher le profil"}
        </button>

        {montre && (
          <div className="profil">
            <img src={personne.imgSrc} alt={personne.fullName} />
            <h2>{personne.fullName}</h2>
            <p><strong>Profession :</strong> {personne.profession}</p>
            <p><strong>Bio :</strong> {personne.bio}</p>
          </div>
        )}

        <div className="timer">
          <p>Temps écoulé depuis le montage : {tempsEcoule} seconde(s)</p>
        </div>
      </div>
    );
  }
}

 

export default App;
