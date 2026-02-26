export default function Score({course,results}){
    function ScoreColor(score){
        if (score<50){
            return "warning"
        }else{
            return ""
        }
    }

    let totalScore = 0;
    let min =99999;
    let max =0;
    const totalStudent = results.length;
    results.forEach(result => {
        totalScore+=result.score;
        if(result.score>max){
            max=result.score;
        }
        if(result.score<min){
            min=result.score;
        }
    });
    const avg = (totalScore/totalStudent).toFixed(2);


   
    
    return <main className="scores-container">
        <div className="scores">
          <h1>{course}</h1>

          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
                {results.map((result,index)=>(
                    <tr key={index}>
                        <td>{result.firstName}</td>
                        <td>{result.lastName}</td>
                        <td className={ScoreColor(result.score)}>{result.score}</td>
                    </tr>
                ))}
            </tbody>
          </table >
          <div className="statistic-panel">
            <div className="group">
                <p>AVERAGE</p>
                <h1>{avg}</h1>
            </div>
            <div className="group">
                <p>MIN</p>
                <h1>{min}</h1>
            </div>
            <div className="group">
                <p>MAX</p>
                <h1>{max}</h1>
            </div>
          </div>
        </div>
      </main>
}