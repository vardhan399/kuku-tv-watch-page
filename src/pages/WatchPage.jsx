
import { useRef, useState } from "react";

import Navbar from "../components/Navbar";
import MainLayout from "../components/MainLayout";
import VideoPlayer from "../components/VideoPlayer";
import EpisodeNav from "../components/EpisodeNav";
import InfoPanel from "../components/InfoPanel";
import Episodes from "../components/Episodes";
import Toast from "../components/Toast";

import { EPISODES } from "../data/episodes";
import { SHOW } from "../data/show";
import { RELATED } from "../data/related";

const SAMPLE_VIDEO = "/videos/sample.mp4";
const SAMPLE_CAPTIONS = "/videos/sample.vtt";

export default function WatchPage() {
  const [currentId, setCurrentId] = useState("trailer");
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [toast, setToast] = useState("");

  const timer = useRef(null);

  const idx = EPISODES.findIndex((e) => e.id === currentId);
  const current = EPISODES[idx] || EPISODES[0];

  const prev = EPISODES[idx - 1];
  const next = EPISODES[idx + 1];

  const go = (ep) => {
    if (!ep || ep.locked) return;

    setCurrentId(ep.id);
    setLiked(false);
    setSaved(false);
  };

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(timer.current);

    timer.current = setTimeout(() => {
      setToast("");
    }, 2000);
  };

  const toggleLike = () => setLiked((v) => !v);
  const toggleSave = () => setSaved((v) => !v);

  const share = async () => {
    const data = {
      title: SHOW.title,
      text: `Watch ${SHOW.title} on Kuku TV`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(data.url);
        showToast("Link copied to clipboard");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        showToast("Could not share");
      }
    }
  };

  return (
    <>
      <Navbar />

      <MainLayout
        left={
          <div className="stage">
            <VideoPlayer
              key={current.id}
              src={current.videoUrl || SAMPLE_VIDEO}
              captions={SAMPLE_CAPTIONS}
              subtitle={`Episode ${current.number} / ${SHOW.totalEpisodes}`}
              liked={liked}
              saved={saved}
              onToggleLike={toggleLike}
              onToggleSave={toggleSave}
              onShare={share}
            />

            <EpisodeNav
              onPrev={() => go(prev)}
              onNext={() => go(next)}
              prevDisabled={!prev || prev.locked}
              nextDisabled={!next || next.locked}
            />
          </div>
        }

        right={
          <InfoPanel
            show={SHOW}
            episodeTitle={current.title}
            related={RELATED}
            liked={liked}
            saved={saved}
            onToggleLike={toggleLike}
            onToggleSave={toggleSave}
            onShare={share}
          >
            <Episodes
              episodes={EPISODES}
              currentId={currentId}
              onSelect={go}
            />
          </InfoPanel>
        }
      />

      <Toast message={toast} />
    </>
  );
}
