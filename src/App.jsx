import Header from "./components/Header";
import Score from "./components/Scores";
import {JAVA_RESULTS,PYTHON_RESULTS,HTML_RESULTS,ENGLISH_RESULTS} from "./data.js"
function App() {
  return (
    <div>
      <Header></Header>
      <div className="score-table">
        <Score course="JAVA" results={JAVA_RESULTS}/>
        <Score course="PYTHON" results={PYTHON_RESULTS}/>
        <Score course="HTML" results={HTML_RESULTS}/>
        <Score course="ENGLISH" results={ENGLISH_RESULTS}/>
      </div>
      
    </div>
  );
}

export default App;
