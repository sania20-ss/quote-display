import { useEffect, useState, useRef } from 'react';

function WhiteBoard() {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const intervalRef = useRef(null);

  // fetching of quote using api
  const fetchQuote = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch("http://localhost:3000/quote");
      if (!res.ok) throw new Error('API error');
      // getting resposne body in data  
      const data = await res.json();
      setQuote(data);
      console.log(data);
      
    //  shows error message
    } catch (err) {
      setError('Failed to fetch quote. Retrying...');
      console.log(err);

    //   regenrate a new quote after 5 sec
    } finally {
      setLoading(false);
      clearInterval(intervalRef.current);
      intervalRef.current = setInterval(fetchQuote, 5000);
    }
  };
  // rerender a new quote page 
  useEffect(() => {
    fetchQuote();
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="bg-white shadow-lg border-solid border-2 border-amber-100 p-8 rounded-md w-11/12 max-w-xl text-center">
      <div className="min-h-[100px]">
         {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : quote ? (
          <>
            <p className="text-xl italic">{`"${quote.q}"`}</p>
            <p className="mt-4 text-gray-600">- {quote.a}</p>
          </>
        ) : null}
      </div>
      <button
        onClick={fetchQuote}
        className="mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Get New Quote
      </button>
    </div>
  );
}

export default WhiteBoard;