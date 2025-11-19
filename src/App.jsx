import { useState,useEffect } from "react";

const App = () => {
  const [trivia, setTrivia] = useState([]);
  const [loading, setLoading] = useState(true);

  const url = "https://opentdb.com/api.php?amount=1";

   useEffect(() => {
    getTrivia().then((respuesta) => {
      setTrivia(respuesta);
      setLoading(false);
      // console.log(respuesta)
    });
  }, []);

  const getTrivia = async () =>{
    try {
      const response = await fetch(url);
      const data = await response.json();
      const {results} = data;
      return results;
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div>
        
      
    </div>
  )
}

export default App
