import { useState } from "react";
import ActionBar from "./ActionBar";
import Description from "./Description";
import Tabs from "./Tabs";
import MoreLikeThis from "./MoreLikeThis";
import "./InfoPanel.css";

const Tag = ({ label }) => <span className="info__tag">{label}</span>;

export default function InfoPanel({ show, episodeTitle, related, children, ...actions }) {
  const [tab, setTab] = useState("episodes");
  const tabs = [
    { id: "episodes", label: "Episodes", count: show.totalEpisodes },
    { id: "more", label: "More like this" },
  ];

  return (
    <div className="info">
      <nav className="info__crumbs">
        <a href="/">Home</a> / <a href="/">{show.title}</a> / <span>{episodeTitle}</span>
      </nav>
      <h1 className="info__title">{show.title} : {episodeTitle}</h1>
      <ActionBar {...actions} />
      <Description text={show.description} />
      <div className="info__tags">
        {show.tags.map((t) => <Tag key={t} label={t} />)}
      </div>
      <Tabs tabs={tabs} active={tab} onChange={setTab} />
      {tab === "episodes" ? children : <MoreLikeThis items={related} />}
    </div>
  );
}
