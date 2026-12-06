import css from "@/app/(private routes)/notes/action/create/CreateNote.module.css";
import { Metadata } from "next";
import CreateNoteClient from "./CreateNote.client";

export const metadata: Metadata = {
  title: "Create note",
  description: "Create your note.",
  openGraph: {
    title: "Create note",
    description: "Create your note.",
    url: "https://08-zustand-two-flax.vercel.app/notes/action/create",
    images: [
      {
        url: `https://ac.goit.global/fullstack/react/notehub-og-meta.jpg`,
        width: 1200,
        height: 630,
        alt: "Create note",
      },
    ],
  },
};

function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <CreateNoteClient />
      </div>
    </main>
  );
}

export default CreateNote;
