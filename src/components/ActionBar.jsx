import IconButton from "./IconButton";
import { HeartIcon, BookmarkIcon, ShareIcon } from "./icons";
import "./ActionBar.css";

export default function ActionBar({ liked, saved, onToggleLike, onToggleSave, onShare }) {
  return (
    <div className="action-bar">
      <IconButton icon={HeartIcon} label={liked ? "Liked" : "Like"} active={liked} onClick={onToggleLike} />
      <IconButton icon={BookmarkIcon} label={saved ? "Saved" : "Save"} active={saved} onClick={onToggleSave} />
      <IconButton icon={ShareIcon} label="Share" onClick={onShare} />
    </div>
  );
}
