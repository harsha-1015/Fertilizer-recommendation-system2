import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Field from "./assets/field.png";
import Signup from "./Signup";
import Location from "./Location";
import About from "./About";
import axios from "axios";

function Home() {
  const [login, setLogin] = useState("Sign up");
  const [checkLog, setLog] = useState(false);
  const [out, setOut] = useState(false);
  const [getsign, setSign] = useState(false);
  const [ans, setAns] = useState("nothing");
  const [ansfind, setAnsfind] = useState(false);
  const [temp, setTemp] = useState(false);
  const [humidity, setHumidity] = useState(false);
  const [recommendation, setRecommendation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const vegetables = [
    "---select the vegetable---",
    "Maize",
    "Sugarcane",
    "Cotton",
    "Tobacco",
    "Paddy",
    "Barley",
    "Wheat",
    "Millets",
    "Oil seeds",
    "Pulses",
    "Ground Nuts",
  ];

  function handleSignIn() {
    setLog(!checkLog);
  }

  function getSignup(data) {
    setLogin(data);
    if (data !== null) {
      setLog(false);
      setSign(true);
    }
  }

  useEffect(() => {
    function setTempHum() {
      if (!temp || !humidity) {
        setTemp(localStorage.getItem("temp"));
        setHumidity(localStorage.getItem("hum"));
      }
    }
    setTempHum();
  }, []);

  function handleRecommendation(event) {
    event.preventDefault();
    setIsLoading(true);
    
    const soilType = document.getElementById("soilColor").value;
    const cropType = document.getElementById("cropType").value;
    const cropAge = document.getElementById("cropAge").value;
    const npkRatio = document.getElementById("npk").value;
    const fertilizerUsed = document.getElementById("fertilize").value;

    const payload = {
      soilType: soilType,
      cropType: cropType,
      cropAge: cropAge,
      npkRatio: npkRatio,
      fertilizerUsed: fertilizerUsed,
      temperature: temp,
      humidity: humidity,
    };
    
    axios
      .post("http://127.0.0.1:8000/api/predict-fertilizer/", payload, {
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        setAns(response.data.fertilizer);
        setRecommendation(response.data.recommendation);
        setAnsfind(true);
        setIsLoading(false);
        localStorage.setItem("recommendation", response.data.fertilizer);
      })
      .catch((error) => {
        console.error("Error fetching fertilizer recommendation:", error);
        alert("An error occurred while getting the recommendation.");
        setIsLoading(false);
      });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-amber-50 to-lime-50 font-sans overflow-x-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-br from-green-400/10 to-amber-300/10 -z-10"></div>
      <div className="absolute top-96 right-0 w-96 h-96 bg-gradient-to-bl from-emerald-300/5 to-yellow-200/5 rounded-full -z-10"></div>
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-green-100">
        <nav className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img src={Field} alt="logo" className="h-10 w-10 object-contain" />
                <div className="absolute -inset-1 bg-green-200 rounded-full blur opacity-30 -z-10"></div>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-amber-600 bg-clip-text text-transparent">AgroFertile</h1>
              <p className="flex items-center text-sm text-gray-600 ml-4 px-3 py-1 bg-white rounded-full shadow-sm border border-green-100" title="Your Location">
                <i className="fa-solid fa-location-dot text-green-500 mr-1"></i>
                <Location />
              </p>
            </div>
            
            <div className="hidden md:flex space-x-6">
              <a href="#homeSec" className="text-green-700 hover:text-green-500 transition-all font-medium relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-500 transition-all group-hover:w-full"></span>
              </a>
              <a href="#footid" className="text-green-700 hover:text-green-500 transition-all font-medium relative group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-500 transition-all group-hover:w-full"></span>
              </a>
              <Link to="/faq" className="text-green-700 hover:text-green-500 transition-all font-medium relative group">
                FAQ
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-500 transition-all group-hover:w-full"></span>
              </Link>
              <a href="#" className="text-green-700 hover:text-green-500 transition-all font-medium relative group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-green-500 transition-all group-hover:w-full"></span>
              </a>
            </div>
            
            <div>
              <button 
                type="button" 
                onClick={handleSignIn}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-5 py-2.5 rounded-xl flex items-center transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <i className="fa-regular fa-circle-user mr-2"></i>
                {login}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative pt-16 pb-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 relative">
            <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-72 h-72 bg-green-300/20 rounded-full blur-3xl -z-10"></div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-green-900 mb-6 leading-tight">
              Intelligent <span className="text-amber-600">Fertilizer</span><br />Recommendation System
            </h1>
            <p className="text-xl text-green-700 font-medium mb-10 max-w-2xl mx-auto">
              Precision agriculture powered by AI to maximize your crop yield and health
            </p>
            
            <div className="flex justify-center space-x-4">
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-green-100">
                <div className="flex items-center text-green-700">
                  <i className="fas fa-seedling text-xl mr-2"></i>
                  <span>Crop-Specific</span>
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-green-100">
                <div className="flex items-center text-green-700">
                  <i className="fas fa-flask text-xl mr-2"></i>
                  <span>Science-Backed</span>
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-green-100">
                <div className="flex items-center text-green-700">
                  <i className="fas fa-bolt text-xl mr-2"></i>
                  <span>Instant Results</span>
                </div>
              </div>
            </div>
          </div>
          
          <p id="homeSec" className="invisible">Home Section</p>
          
          {/* How to use section */}
          <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 mb-20 border border-green-100 transform transition-all hover:shadow-2xl">
            <h2 className="text-3xl font-bold text-center text-green-900 mb-8 relative">
              How It Works
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-green-400 to-amber-400 rounded-full"></div>
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed text-center">
              Our AI-powered system analyzes multiple factors to provide the perfect fertilizer recommendation for your crops. 
              Simply provide details about your soil, crop, and recent fertilization practices, and our algorithm will 
              generate a customized plan to optimize your harvest.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center p-6 bg-gradient-to-b from-white to-green-50 rounded-2xl shadow-md border border-green-100 hover:shadow-lg transition-all">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-green-100 flex items-center justify-center text-green-700 text-2xl">
                  1
                </div>
                <h3 className="font-semibold text-green-800 mb-2">Input Your Data</h3>
                <p className="text-gray-600 text-sm">Share details about your soil, crop type, and practices</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-b from-white to-amber-50 rounded-2xl shadow-md border border-amber-100 hover:shadow-lg transition-all">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700 text-2xl">
                  2
                </div>
                <h3 className="font-semibold text-amber-800 mb-2">AI Analysis</h3>
                <p className="text-gray-600 text-sm">Our algorithm processes your data with precision</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-b from-white to-lime-50 rounded-2xl shadow-md border border-lime-100 hover:shadow-lg transition-all">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-lime-100 flex items-center justify-center text-lime-700 text-2xl">
                  3
                </div>
                <h3 className="font-semibold text-lime-800 mb-2">Get Recommendations</h3>
                <p className="text-gray-600 text-sm">Receive tailored fertilizer advice instantly</p>
              </div>
            </div>
          </div>
          
          {/* Form Section */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-br from-white to-green-50 rounded-3xl shadow-2xl overflow-hidden border border-green-200">
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white text-center">
                <h2 className="text-3xl font-bold">Crop Analysis Form</h2>
                <p className="opacity-90">Enter your agricultural data for personalized recommendations</p>
              </div>
              
              <form className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-green-800 font-medium mb-3">Soil Color</label>
                    <div className="relative">
                      <select 
                        id="soilColor" 
                        className="w-full px-4 py-3.5 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
                      >
                        <option value="">Select Soil Color</option>
                        <option value="Black">Black</option>
                        <option value="Loamy">Loamy</option>
                        <option value="Red">Red</option>
                        <option value="Sandy">Sandy</option>
                        <option value="Clayey">Clayey</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <i className="fas fa-chevron-down"></i>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-green-800 font-medium mb-3">Crop Type</label>
                    <div className="relative">
                      <select 
                        id="cropType" 
                        className="w-full px-4 py-3.5 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
                      >
                        {vegetables.map((vegi, index) => (
                          <option value={vegi} key={index}>
                            {vegi}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <i className="fas fa-chevron-down"></i>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-green-800 font-medium mb-3">Age of Crop (days)</label>
                    <input 
                      type="number" 
                      id="cropAge" 
                      placeholder="e.g. 15" 
                      className="w-full px-4 py-3.5 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-green-800 font-medium mb-3">Fertilizer used in past 10 days</label>
                    <div className="relative">
                      <select 
                        id="fertilize" 
                        className="w-full px-4 py-3.5 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
                      >
                        <option value="">Select Option</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <i className="fas fa-chevron-down"></i>
                      </div>
                    </div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-green-800 font-medium mb-3">NPK ratio (e.g., 10-10-10)</label>
                    <input 
                      type="text" 
                      id="npk" 
                      placeholder="Enter NPK ratio"
                      className="w-full px-4 py-3.5 border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  id="generate" 
                  onClick={handleRecommendation}
                  disabled={isLoading}
                  className={`w-full py-4 px-4 rounded-xl font-bold text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 ${isLoading ? 'bg-green-400 cursor-not-allowed' : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800'} flex items-center justify-center`}
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing Your Data...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-calculator mr-2"></i>
                      Generate Recommendation
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Recommendation Modal */}
      <div className={`fixed inset-0 flex items-center justify-center z-50 transition-all duration-300 ${ansfind ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setAnsfind(false)}></div>
        <div className={`relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full mx-4 p-1 transform transition-all duration-500 ${ansfind ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
          <div className="bg-gradient-to-r from-green-600 to-green-700 p-6 text-white rounded-t-2xl">
            <h3 className="text-2xl font-bold">Your Fertilizer Recommendation</h3>
            <p className="opacity-90">Personalized advice for your crops</p>
          </div>
          
          <div className="p-6">
            <div className="bg-green-50 rounded-2xl p-5 mb-6 border border-green-200">
              <h4 className="font-semibold text-green-800 mb-3">Recommended NPK Values:</h4>
              {ans && typeof ans === "object" ? (
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(ans).map(([key, value], index) => (
                    <div key={index} className="text-center p-3 bg-white rounded-xl shadow-sm">
                      <div className="text-lg font-bold text-green-700">{key}</div>
                      <div className="text-2xl font-bold text-green-600">{value}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xl font-semibold text-green-700 text-center py-3">{ans}</p>
              )}
            </div>

            <div>
              <h4 className="font-semibold text-green-800 mb-3">Additional Tips:</h4>
              {recommendation && typeof recommendation === "object" ? (
                <ul className="space-y-2">
                  {Object.entries(recommendation).map(([key, value], index) => (
                    <li key={index} className="flex items-start">
                      <i className="fas fa-leaf text-green-500 mt-1 mr-3"></i>
                      <span>
                        <strong className="text-green-700">{key.replace(/_/g, " ")}:</strong> {value}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-700">{recommendation}</p>
              )}
            </div>
            
            <div className="flex gap-4 mt-8">
              <button 
                type="button" 
                onClick={() => setAnsfind(false)}
                className="flex-1 py-3 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-medium transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Apply Recommendation
              </button>
              <button 
                type="button" 
                onClick={() => setAnsfind(false)}
                className="flex-1 py-3 px-4 bg-white border border-green-200 text-green-700 rounded-xl font-medium transition-all duration-300 hover:bg-green-50"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <p id="footid" className="invisible">Footer</p>
      <footer className="bg-gradient-to-b from-green-500 to-green-300 text-black pt-16 pb-8">
        <div className="container mx-auto px-4">
          <About />
        </div>
      </footer>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default Home;