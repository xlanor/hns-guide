import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

const Home = lazy(() => import('./pages/Home'));
const SpeciesList = lazy(() => import('./pages/SpeciesList'));
const SpeciesDetail = lazy(() => import('./pages/SpeciesDetail'));
const MovesList = lazy(() => import('./pages/MovesList'));
const MoveDetail = lazy(() => import('./pages/MoveDetail'));
const Items = lazy(() => import('./pages/Items'));
const ItemDetail = lazy(() => import('./pages/ItemDetail'));
const WildEncounters = lazy(() => import('./pages/WildEncounters'));
const Trainers = lazy(() => import('./pages/Trainers'));
const StaticPokemon = lazy(() => import('./pages/StaticPokemon'));
const Evolutions = lazy(() => import('./pages/Evolutions'));
const LearnsetsList = lazy(() => import('./pages/LearnsetsList'));
const LearnsetDetail = lazy(() => import('./pages/LearnsetDetail'));
const FAQ = lazy(() => import('./pages/FAQ'));
const MoveTutors = lazy(() => import('./pages/MoveTutors'));
const Berries = lazy(() => import('./pages/Berries'));
const GymRematches = lazy(() => import('./pages/GymRematches'));
const Completion = lazy(() => import('./pages/Completion'));
const Credits = lazy(() => import('./pages/Credits'));
const More = lazy(() => import('./pages/More'));

const WalkthroughModule = import('./pages/Walkthrough');
const WalkthroughIndex = lazy(() => WalkthroughModule.then(m => ({ default: m.WalkthroughIndex })));
const WalkthroughSection = lazy(() => WalkthroughModule.then(m => ({ default: m.WalkthroughSection })));

function Loading() {
  return <div className="loading">Loading...</div>;
}

export default function App() {
  return (
    <HashRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="species" element={<SpeciesList />} />
            <Route path="species/:slug" element={<SpeciesDetail />} />
            <Route path="moves" element={<MovesList />} />
            <Route path="moves/:slug" element={<MoveDetail />} />
            <Route path="items" element={<Items />} />
            <Route path="items/:slug" element={<ItemDetail />} />
            <Route path="wild-encounters" element={<WildEncounters />} />
            <Route path="trainers" element={<Trainers />} />
            <Route path="static-pokemon" element={<StaticPokemon />} />
            <Route path="evolutions" element={<Evolutions />} />
            <Route path="learnsets" element={<LearnsetsList />} />
            <Route path="learnsets/:slug" element={<LearnsetDetail />} />
            <Route path="walkthrough" element={<WalkthroughIndex />} />
            <Route path="walkthrough/:slug" element={<WalkthroughSection />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="move-tutors" element={<MoveTutors />} />
            <Route path="berries" element={<Berries />} />
            <Route path="gym-rematches" element={<GymRematches />} />
            <Route path="completion" element={<Completion />} />
            <Route path="credits" element={<Credits />} />
            <Route path="more" element={<More />} />
            <Route path="*" element={<div className="empty-state">Page not found</div>} />
          </Route>
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
