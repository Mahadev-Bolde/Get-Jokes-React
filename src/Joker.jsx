import { useEffect } from "react";
import { useState } from "react";

const Joker = () => {
  let jokeApi = "https://official-joke-api.appspot.com/random_joke";

  const [joke, setJoke] = useState({ setUp: "", punchline: "" });

  let getNewJoke = async () => {
    await fetch(jokeApi)
      .then((Response) => Response.json())
      .then((data) => setJoke({ setUp: data.setup, punchline: data.punchline }))
      .catch((err) => console.log(err));
  };

  async function getFirstTimeJoke() {
    await fetch(jokeApi)
      .then((Response) => Response.json())
      .then((data) => setJoke({ setUp: data.setup, punchline: data.punchline }))
      .catch((err) => console.log(err));
  }

  useEffect(() => {
    getFirstTimeJoke();
  }, []);

  function handleClick() {
    getNewJoke();
  }
  return (
    <div className="flex h-100 w-full flex-col justify-center items-center gap-4">
      <h1 className="text-white text-2xl font-bold">Joker</h1>
      <div className="w-[300px] bg-gray-200 text-black p-4 rounded-lg mb-4 flex flex-col items-start gap-2">
        <p>SetUp: {joke.setUp}</p>
        <p>Punchline: {joke.punchline}</p>
      </div>
      <button
        onClick={handleClick}
        className="px-4 py-3 bg-blue-400 text-white rounded-lg cursor-pointer">
        Get Joke
      </button>
    </div>
  );
};

export default Joker;
