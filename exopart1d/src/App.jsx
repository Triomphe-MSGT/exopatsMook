import { useState } from "react";
import Statistics from "./components/Statistique";
import "./App.css";

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const handleclickgood = () => {
    setGood(good + 1);
  };
  const handleclickbad = () => {
    setBad(bad + 1);
  };
  const handleclickneutral = () => {
    setNeutral(neutral + 1);
  };
  const total = good + bad + neutral;
  const moyenne = (good + bad + neutral) / 3;
  const pourcentage = (good + bad + neutral) / 100;
  return (
    <div className="content">
      <h1>Donnez votre avis</h1>
      <button onClick={handleclickgood}>good</button>
      <button onClick={handleclickbad}>bad</button>
      <button onClick={handleclickneutral}>neutral</button>
      <h2>statistiques</h2>
      <Statistics
        good={good}
        bad={bad}
        neutral={neutral}
        total={total}
        moyen={moyenne}
        pourcentage={pourcentage}
      />
    </div>
  );
};
export default App;
