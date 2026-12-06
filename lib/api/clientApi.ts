import { User } from "@/types/user";
import { api } from "./api";
import type { Note } from "@/types/note";

interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

interface CreateNoteParams {
  title: string;
  content: string;
  tag: Note["tag"];
}

interface RegisterRequest {
  email: string;
  password: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface LogoutRequest {
  success: boolean;
}

interface CheckSessionRequest {
  success: boolean;
}

interface UpdateMeRequest {
  username: string;
}

export async function fetchNotes(
  page: number,
  perPage: number,
  search: string,
  tag?: string,
): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      search,
      tag,
    },
  });
  return data;
}

export async function fetchNoteById(id: Note["id"]): Promise<Note> {
  const { data } = await api.get<Note>(`/notes/${id}`);
  return data;
}

export async function createNote(newNote: CreateNoteParams): Promise<Note> {
  const { data } = await api.post<Note>("/notes", newNote);
  return data;
}

export async function deleteNote(id: Note["id"]): Promise<Note> {
  const { data } = await api.delete<Note>(`/notes/${id}`);
  return data;
}

export async function register(registerData: RegisterRequest): Promise<User> {
  const { data } = await api.post<User>("/auth/register", registerData);
  return data;
}

export async function login(loginData: LoginRequest): Promise<User> {
  const { data } = await api.post<User>("/auth/login", loginData);
  return data;
}

export async function logout(): Promise<LogoutRequest> {
  const { data } = await api.post<LogoutRequest>("/auth/logout", null);
  return data;
}

export async function checkSession(): Promise<CheckSessionRequest> {
  const { data } = await api.get<CheckSessionRequest>("/auth/session");
  return data;
}

export async function getMe(): Promise<User> {
  const { data } = await api.get<User>("/users/me");
  return data;
}

export async function updateMe(userData: UpdateMeRequest): Promise<User> {
  const { data } = await api.patch<User>("/users/me", userData);
  return data;
}
