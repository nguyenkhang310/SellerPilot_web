import { createContext, useContext } from "react";

export interface DeckState {
  /** Zero-based slide index. */
  index: number;
  total: number;
  /** This slide is the one on screen (drives entrance animations and video playback). */
  active: boolean;
  /** This slide or a neighbour is on screen: its media may start loading. */
  near?: boolean;
  /** Static render (thumbnails, presenter previews, PDF export): no animation, no video. */
  still: boolean;
}

export const DeckContext = createContext<DeckState>({
  index: 0,
  total: 1,
  active: false,
  still: false,
});

export const useDeck = () => useContext(DeckContext);
