import { Header } from "./components/Header.jsx";
import { Hero } from "./components/Hero.jsx";
import { ResourceGrid } from "./components/ResourceGrid.jsx";
import { RecordsBoard } from "./components/RecordsBoard.jsx";

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ResourceGrid />
        <RecordsBoard />
      </main>
    </>
  );
}