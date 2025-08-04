

import './App.css';
import Form from './components/Form';
import Hero from './components/Hero';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-5">
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-md overflow-hidden">
        {/* Hero at top */}
        <Hero />

        {/* Form immediately below */}
        <Form />
      </div>
    </div>
  );
}

export default App;
