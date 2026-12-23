import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell, ChildGuard } from './components/AppShell';
import { ProfilesPage } from './pages/ProfilesPage';
import { CreateProfilePage } from './pages/CreateProfilePage';
import { AdultPage } from './pages/AdultPage';
import { LearnPage } from './pages/LearnPage';
import { CoursePage } from './pages/CoursePage';
import { LessonPage } from './pages/LessonPage';
import { ShopPage } from './pages/ShopPage';
import { PetPage } from './pages/PetPage';
import { ChallengesPage } from './pages/ChallengesPage';
import { AvatarPage } from './pages/AvatarPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Rutas públicas / de adultos (sin guardián infantil) */}
        <Route path="/" element={<ProfilesPage />} />
        <Route path="/crear" element={<CreateProfilePage />} />
        <Route path="/adultos" element={<AdultPage />} />

        {/* Rutas infantiles: requieren perfil activo y respetan el límite de tiempo */}
        <Route element={<ChildGuard />}>
          <Route path="/leccion/:courseId/:lessonId" element={<LessonPage />} />
          <Route element={<AppShell />}>
            <Route path="/aprender" element={<LearnPage />} />
            <Route path="/curso/:courseId" element={<CoursePage />} />
            <Route path="/tienda" element={<ShopPage />} />
            <Route path="/mascota" element={<PetPage />} />
            <Route path="/desafios" element={<ChallengesPage />} />
            <Route path="/avatar" element={<AvatarPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
