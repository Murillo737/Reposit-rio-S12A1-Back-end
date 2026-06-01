import "./App.css";
import HeavyComponent from "./components/HeavyComponent";
import ImageGallery from "./components/ImageGallery";

function App() {
  console.time("App Render");

  return (
    <div className="container">
      <h1>Performance Optimization Lab</h1>

      <HeavyComponent />

      <ImageGallery />
    </div>
  );
}

export default App;
