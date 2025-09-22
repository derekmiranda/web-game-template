import Modal from "./components/Modal/index";
import { useGameState } from "./hooks/useGameState";
import Context from "./context";
import { useCallback, useMemo } from "react";
import { initializeGameState } from "./reducers";
import { ErrorBoundary } from "react-error-boundary";
import "./App.css";

const Fallback = () => {
  const resetGame = useCallback(() => {
    window.location.reload();
  }, []);

  return (
    <>
      <p>{"Sorry, something broke :( Try refreshing the game"}</p>
      <button onClick={resetGame}>Reset Game</button>
    </>
  );
};

function App() {
  const initialState = useMemo(() => initializeGameState(), []);
  const { state, dispatch } = useGameState(initialState);

  try {
    return (
      <ErrorBoundary fallback={<Fallback />}>
        <Context.Provider value={{ state, dispatch }}>
          <Modal isOpen={false} />
          <main></main>
        </Context.Provider>
      </ErrorBoundary>
    );
  } catch {
    return;
  }
}

export default App;
