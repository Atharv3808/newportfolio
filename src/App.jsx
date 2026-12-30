import { useCallback, useEffect, useRef, useState } from 'react';
import Loader from './components/Loader.jsx';
import Home from './components/Home.jsx';
import TabBar from './components/TabBar.jsx';
import Work from './components/Work.jsx';
import ProjectDetail from './components/ProjectDetail.jsx';
import Experience from './components/Experience.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

// App shell: view navigation (home index + inner pages), the curtain
// loader sequence, and scroll-reveal observation — ported 1:1 from the
// built site's script.
export default function App() {
  const [view, setView] = useState('home');
  const [projectId, setProjectId] = useState('botman');
  const [loader, setLoader] = useState('playing'); // playing | done | gone
  const [typewriterStart, setTypewriterStart] = useState(false);
  const loaderRef = useRef(null);
  loaderRef.current = loader;

  const go = useCallback((next) => {
    setView(next);
    window.scrollTo(0, 0);
  }, []);

  const openProject = useCallback((id) => {
    setProjectId(id);
    setView('project');
    window.scrollTo(0, 0);
  }, []);

  /* scroll reveals */
  useEffect(() => {
    const els = document.querySelectorAll('.view.active .reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    const raf = requestAnimationFrame(() => els.forEach((el) => io.observe(el)));
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [view, projectId]);

  /* loader: the race car pushes the black curtain right to reveal the name,
     holds, then the name panel slides down into the homepage (CSS
     choreography in styles.css). JS handles skip, the homepage stagger +
     typewriter sync, and removal. Skippable on click/tap/keypress; hard
     timeout + CSS failsafe mean it can never stick. */
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let finished = false;
    const timers = [];

    const revealHome = () => {
      document.body.classList.remove('booting', 'intro-wait');
      document.body.classList.add('intro-in');
      setTypewriterStart(true);
      /* once the stagger-in finishes, drop the intro class: the bands'
         fill-mode transform animation would otherwise keep each band in its
         own stacking context, trapping the photo/car/stickers under the
         next band's tab */
      timers.push(setTimeout(() => document.body.classList.remove('intro-in'), 1150));
    };

    const cleanup = () => {
      document.removeEventListener('click', skipOnClick, true);
      document.removeEventListener('keydown', finish);
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      cleanup();
      revealHome();
      setLoader('done');
      setTimeout(() => setLoader('gone'), reduced ? 60 : 380);
    };

    /* skip on any click/tap — capture phase, so the click that skips
       doesn't also activate a band underneath the loader */
    function skipOnClick(e) {
      e.preventDefault();
      e.stopPropagation();
      finish();
    }

    if (reduced) {
      finish();
      return cleanup;
    }

    document.body.classList.add('booting', 'intro-wait');
    document.addEventListener('click', skipOnClick, true);
    document.addEventListener('keydown', finish);

    /* pacing: .4s black hold, 2s car push, .9s name hold — the name panel
       starts sliding down at 3.3s; bands stagger in from the top and the
       role typewriter starts as it clears */
    timers.push(setTimeout(revealHome, 3300));
    /* sequence complete: drop the loader and its skip handlers */
    timers.push(
      setTimeout(() => {
        if (finished) return;
        finished = true;
        cleanup();
        setLoader('gone');
      }, 4250),
    );
    /* hard fallback no matter what */
    timers.push(setTimeout(finish, 4600));

    return () => {
      timers.forEach(clearTimeout);
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {loader !== 'gone' && <Loader done={loader === 'done'} />}

      <Home active={view === 'home'} go={go} startTypewriter={typewriterStart} />

      <div id="inner" style={{ display: view === 'home' ? 'none' : 'block' }}>
        <TabBar view={view} go={go} />
        <Work active={view === 'work'} openProject={openProject} />
        <Experience active={view === 'experience'} />
        <About active={view === 'about'} />
        <Contact active={view === 'contact'} />
        <ProjectDetail
          active={view === 'project'}
          projectId={projectId}
          go={go}
          openProject={openProject}
        />
        <Footer />
      </div>
    </>
  );
}
