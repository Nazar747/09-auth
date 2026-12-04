import { NoteCreatePayload } from "@/types/note";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface NoteDraftStore {
  draft: NoteCreatePayload;
  setDraft: (note: NoteCreatePayload) => void;
  clearDraft: () => void;
}

const initialDraft: NoteCreatePayload = {
  title: "",
  content: "",
  tag: "Todo",
};

export const useNoteDraftStore = create<NoteDraftStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (note) => set({ draft: note }),
      clearDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: "draft-store",
      partialize: (state) => ({ draft: state.draft }),
    },
  ),
);
