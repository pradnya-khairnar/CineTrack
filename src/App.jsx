import Home from "./pages/Home";
import WatchlistProvider from "./context/WatchlistProvider";

export default function App() {
  return (
    <div className="App">
      <WatchlistProvider>
        <Home />
      </WatchlistProvider>
    </div>
  );
}
