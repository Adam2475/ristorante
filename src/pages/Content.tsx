import React from 'react';
import './Content.css';

const Content: React.FC = () => (
  <main className="main">
    <div className="hero-section">
      <img src="image.jpg" alt="Fuori" className="fuori-img" />
      <div className="hero-text">
        <h1>The Banyan</h1>
        <p>Autentica esperienza indiana a Firenze.</p>
      </div>
    </div>
    <h2>Il Luogo</h2>
    <div className='separator'></div>
    <p>A un passo da Bergamo - dieci minuti di macchina - 
        eppure lontana dalle frenesie e dal traffico, 
        Da Vittorio Relais & Chateaux è affondato nella 
        curata campagna che fa da corona e rappresenta il polmone verde della città. 
        Nei dieci ettari della tenuta sono dislocati campo da tennis, campo per il calcetto e due 
        laghetti naturali, in un ideale percorso di relax.
        Presso il ristorante è a disposizione degli ospiti un punto di ricarica per auto elettriche, 
        così, mentre vi gustate un momento di pausa, il nostro staff si prenderà cura della vostra ù
        automobile ricaricandola.</p>
    <img src="/fuori.jpeg" alt="Fuori" className="fuori-img" />

    <h2>La nostra cucina</h2>
    <div className='separator'></div>
    <p>Le materie prime sono di altissimo livello: 
      scampi di Mazara del Vallo, carni piemontesi, funghi nostrani, tartufi 
      d’Alba e una quantità indescrivibile di altri ingredienti che viaggiano ogni giorno dai luoghi di origine 
      alla cucina del ristorante.
    </p>
    <p>Il concetto di "tradizione lombarda e genio creativo" ben rappresenta il 
      filo conduttore dei menù che sono aggiornati e rivoluzionati insieme al divenire del mercato e delle stagioni. 
      La cura, l'attenzione e l'approfondimento dei temi culinari è allargato per non far torto a nessun palato. 
      L’evoluzione della cultura in cucina ha portato alla conoscenza approfondita e perfetta delle materie prime, 
      alla scelta di tecniche ricercate ed al rigore assoluto nella manipolazione. Libertà negli accostamenti, 
      piccoli tocchi di colore e vivacità dei sapori creano contrasti che si incontrano fisicamente 
      in un crescendo di armonia del gusto.</p>
    <img src="/cucina.jpeg" alt="Cucina" className="fuori-img" />
  </main>
);

export default Content;
